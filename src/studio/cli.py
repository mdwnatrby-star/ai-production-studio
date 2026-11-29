"""Minimal CLI for humans and host agents."""
import argparse
import json

from .runtime import StudioRuntime


def main() -> None:
    parser = argparse.ArgumentParser(prog="studio")
    parser.add_argument("--root", default=".studio")
    sub = parser.add_subparsers(dest="command", required=True)
    sub.add_parser("projects")
    sub.add_parser("capabilities")
    args = parser.parse_args()
    runtime = StudioRuntime(args.root)
    if args.command == "projects":
        print(json.dumps(runtime.list_projects(), indent=2))
    else:
        print(json.dumps(runtime.registry.discover(), indent=2))


if __name__ == "__main__":
    main()
