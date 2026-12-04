/** Switch authored expression and phoneme groups in a character SVG. */
export function applyFaceState(svg,{expression="neutral",viseme="REST"}={}) {
  if(!svg?.querySelectorAll) throw new TypeError("A character SVG root is required");
  const expressionNodes=svg.querySelectorAll("[data-expression]");
  for(const node of expressionNodes) node.setAttribute("display",node.getAttribute("data-expression")===expression?"inline":"none");
  const mouth=svg.querySelector("#face-mouth");
  const visemeNodes=mouth?.querySelectorAll("[data-viseme]")||[];
  const speaking=viseme!=="REST";
  const expressionMouth=mouth?.querySelectorAll("[data-expression]")||[];
  for(const node of expressionMouth) node.setAttribute("display",speaking?"none":node.getAttribute("data-expression")===expression?"inline":"none");
  for(const node of visemeNodes) node.setAttribute("display",node.getAttribute("data-viseme")===viseme?"inline":"none");
  return svg;
}
