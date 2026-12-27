export type Flow = {
  flow_x(x: number, y: number, p: number): number;
  flow_y(x: number, y: number, p: number): number;
};
export const jsFlow: Flow = {
  flow_x: (x,y,p) => (y-.5)*.003+(p-.5)*.0004-(x-.5)*.00012,
  flow_y: (x,y,p) => (.5-x)*.003+(p-.5)*.00036-(y-.5)*.00012,
};
