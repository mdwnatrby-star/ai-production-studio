function rotatePoint(point, pivot, degrees) {
  const radians = degrees * Math.PI / 180;
  const c = Math.cos(radians), s = Math.sin(radians);
  const x = point[0] - pivot[0], y = point[1] - pivot[1];
  return [pivot[0] + x * c - y * s, pivot[1] + x * s + y * c];
}

function rootPoint(point, root, rootPivot) {
  const turned = rotatePoint(point, rootPivot, Number(root.rotation || 0));
  return [turned[0] + Number(root.x || 0), turned[1] + Number(root.y || 0)];
}

/** Apply a semantic pose to an SVG whose part groups are drawn in their own pivot space. */
export function applyCharacterPose(svg, rig, pose = {}) {
  if (!svg || !rig?.joints) throw new TypeError("An SVG root and a rig with joints are required");
  const root = pose.root || {};
  const rootPivot = rig.joints.root?.pivot || [0, 0];
  const angles = pose.joints || {};
  const cache = new Map();

  const worldInfo = (name) => {
    if (cache.has(name)) return cache.get(name);
    const joint = rig.joints[name];
    if (!joint) throw new Error(`Unknown rig joint: ${name}`);
    const localAngle = Number(angles[name] ?? 0);
    let pivot = rootPoint(joint.pivot || rootPivot, root, rootPivot);
    let worldAngle = Number(root.rotation || 0);
    if (joint.parent && joint.parent !== "root") {
      const chain = [];
      let parentName = joint.parent;
      while (parentName && parentName !== "root") {
        const parent = rig.joints[parentName];
        if (!parent) throw new Error(`Unknown parent joint: ${parentName}`);
        chain.unshift(parentName);
        parentName = parent.parent;
      }
      for (const ancestorName of chain) {
        const ancestor = worldInfo(ancestorName);
        pivot = rotatePoint(pivot, ancestor.pivot, ancestor.localAngle);
        worldAngle += ancestor.localAngle;
      }
    }
    const info = {pivot, localAngle, worldAngle: worldAngle + localAngle};
    cache.set(name, info);
    return info;
  };

  for (const [name, joint] of Object.entries(rig.joints)) {
    if (!joint.target) continue;
    const element = svg.querySelector(`#${CSS.escape(joint.target)}`);
    if (!element) throw new Error(`SVG is missing rig target #${joint.target}`);
    const info = worldInfo(name);
    const [min, max] = joint.limits || [-180, 180];
    const requested = Number(angles[name] ?? 0);
    const clamped = Math.max(min, Math.min(max, requested));
    // Parent transforms are composed into the child's world pivot and angle.
    const angle = info.worldAngle - requested + clamped;
    element.setAttribute("transform", `translate(${info.pivot[0].toFixed(3)} ${info.pivot[1].toFixed(3)}) rotate(${angle.toFixed(3)})`);
  }
  return svg;
}
