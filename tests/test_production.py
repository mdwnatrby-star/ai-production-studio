import pytest
from studio.production import GateLedger, reference_production_blueprint


def test_reference_blueprint_has_parallel_preproduction_branches():
    blueprint = reference_production_blueprint()
    blueprint.validate()
    units = {unit.id: unit for unit in blueprint.work_units}
    assert units["development.character_design"].depends_on == ("development.script",)
    assert units["development.preproduction_sound"].depends_on == ("development.script",)
    assert set(units["development.production_plan"].depends_on) == {
        "development.storyboard", "development.preproduction_sound"
    }


def test_only_director_signoff_unlocks_next_phase():
    ledger = GateLedger(reference_production_blueprint())
    assert ledger.is_unlocked("development")
    assert not ledger.is_unlocked("production")
    with pytest.raises(PermissionError):
        ledger.sign("gate.preproduction", signed_by="writer", role="screenwriter",
                    decision="approved", rationale="ready")
    ledger.sign("gate.preproduction", signed_by="director-1", role="director",
                decision="approved", rationale="Evidence reviewed.")
    assert ledger.is_unlocked("production")
    assert not ledger.is_unlocked("post")


def test_rework_does_not_unlock_and_feedback_returns_to_idea_cycle():
    ledger = GateLedger(reference_production_blueprint())
    ledger.sign("gate.preproduction", signed_by="director-1", role="director",
                decision="rework", rationale="Storyboard needs revision.")
    assert not ledger.is_unlocked("production")
    assert ledger.feedback("The central question becomes unclear mid-film.")["target"] == "development.idea_research"


def test_blueprint_rejects_cyclic_dependencies():
    from dataclasses import replace
    blueprint = reference_production_blueprint()
    units = list(blueprint.work_units)
    units[0] = replace(units[0], depends_on=("development.script",))
    with pytest.raises(ValueError, match="cyclic"):
        replace(blueprint, work_units=tuple(units)).validate()
