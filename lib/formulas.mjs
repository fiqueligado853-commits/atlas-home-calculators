const formulas = {
  'will-a-queen-bed-fit-calculator': ([roomWidth,roomLength,bedWidth,bedLength]) => roomLength>bedLength ? (roomWidth-bedWidth)/2 : NaN,
  'bookshelf-spacing-calculator': ([height,thickness,shelves]) => (height-thickness*shelves)/(shelves+1),
  'wallpaper-calculator': ([width,height,rollWidth,rollLength]) => Math.ceil(Math.ceil(width/rollWidth) / Math.floor(rollLength*12/height)),
  'tile-layout-and-waste-calculator': ([length,width,extra,box]) => Math.ceil(length*width*(1+extra/100)/box),
  'vinyl-plank-flooring-calculator': ([span,plank,minEdge]) => {const remainder=span%plank; const edge=remainder===0?plank:(plank+remainder)/2; return span>=plank && edge>=minEdge ? edge : NaN},
  'hallway-runner-rug-size-calculator': ([width, border]) => width - 2 * border,
  'curtain-panel-calculator': ([rod, fullness, panel]) => Math.ceil(rod * fullness / panel),
  'picture-spacing-calculator': ([span, width, count]) => (span - width * count) / (count + 1),
  'bar-stool-spacing-calculator': ([span, width, count]) => span / count - width,
  'pendant-light-spacing-over-kitchen-island': ([length, inset, count]) => count >= 2 ? (length - 2 * inset) / (count - 1) : NaN,
  'countertop-square-footage-calculator': ([length, depth]) => length * depth / 144,
  'ceiling-paint-calculator': ([length, width, coats, coverage]) => Math.ceil(length * width * coats / coverage)
};
export function calculate(tool, values) {
  const numbers = values.map(Number);
  if (numbers.length !== tool.fields.length || numbers.some((value, i) => !Number.isFinite(value) || value <= 0 || value > tool.fields[i].max || (tool.fields[i].whole && !Number.isInteger(value)))) return null;
  const result = formulas[tool.rule ?? tool.slug]?.(numbers);
  return Number.isFinite(result) && result > 0 ? result : null;
}
