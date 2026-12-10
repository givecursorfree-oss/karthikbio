// Generated from the live Apollo site (meteor streaks in the fixed StarsBackground).
// Every streak is a 1px-tall gradient line, rotated 22.6deg, that travels (tx,ty) with ease-out,
// fading from opacity .3 to 0 while scaling toward `scaleEnd`, then rests and loops.
export interface Meteor {
  left: number
  top: number
  width: number
  /** full loop length in ms */
  period: number
  /** ms spent resting at the start of every loop */
  hold: number
  /** ms of the travelling tween */
  duration: number
  scaleEnd: number
  /** ms offset into the loop at page load */
  phase: number
}

export const METEOR_ROTATE = 22.6
export const METEOR_TRAVEL = { x: 780, y: 324.7 }

export const meteors: Meteor[] = [
  {
    "left": -110,
    "top": 40,
    "width": 110,
    "period": 11020,
    "hold": 1599,
    "duration": 8000,
    "scaleEnd": 1.0,
    "phase": 10812
  },
  {
    "left": -100,
    "top": 70,
    "width": 100,
    "period": 6777,
    "hold": 212,
    "duration": 5548,
    "scaleEnd": 0.6,
    "phase": 6453
  },
  {
    "left": -120,
    "top": 140,
    "width": 100,
    "period": 8200,
    "hold": 641,
    "duration": 6951,
    "scaleEnd": 1.4,
    "phase": 7922
  },
  {
    "left": -120,
    "top": 160,
    "width": 100,
    "period": 7094,
    "hold": 104,
    "duration": 5887,
    "scaleEnd": 1.2,
    "phase": 6763
  },
  {
    "left": -120,
    "top": 473.2,
    "width": 100,
    "period": 13414,
    "hold": 2027,
    "duration": 5990,
    "scaleEnd": 0.9,
    "phase": 13166
  },
  {
    "left": -100,
    "top": -30,
    "width": 100,
    "period": 10369,
    "hold": 2318,
    "duration": 6006,
    "scaleEnd": 0.7,
    "phase": 10027
  },
  {
    "left": -10,
    "top": -30,
    "width": 100,
    "period": 13824,
    "hold": 3175,
    "duration": 7398,
    "scaleEnd": 1.1,
    "phase": 13552
  },
  {
    "left": 50,
    "top": -40,
    "width": 100,
    "period": 6992,
    "hold": 952,
    "duration": 5069,
    "scaleEnd": 0.8,
    "phase": 6671
  },
  {
    "left": -90,
    "top": -40,
    "width": 100,
    "period": 11526,
    "hold": 1058,
    "duration": 5996,
    "scaleEnd": 1.2,
    "phase": 11283
  },
  {
    "left": 200,
    "top": -30,
    "width": 100,
    "period": 11628,
    "hold": 2970,
    "duration": 5644,
    "scaleEnd": 1.0,
    "phase": 11381
  },
  {
    "left": 290,
    "top": -40,
    "width": 100,
    "period": 9417,
    "hold": 2016,
    "duration": 5409,
    "scaleEnd": 0.8,
    "phase": 9189
  },
  {
    "left": 120,
    "top": -40,
    "width": 100,
    "period": 12050,
    "hold": 5393,
    "duration": 5287,
    "scaleEnd": 0.6,
    "phase": 11689
  },
  {
    "left": 140,
    "top": -40,
    "width": 100,
    "period": 10057,
    "hold": 2338,
    "duration": 5762,
    "scaleEnd": 0.9,
    "phase": 9726
  },
  {
    "left": -100,
    "top": 449.5,
    "width": 100,
    "period": 13099,
    "hold": 5400,
    "duration": 6001,
    "scaleEnd": 0.8,
    "phase": 12853
  },
  {
    "left": -120,
    "top": 10,
    "width": 100,
    "period": 8200,
    "hold": 641,
    "duration": 6951,
    "scaleEnd": 1.2,
    "phase": 7922
  },
  {
    "left": 140,
    "top": -30,
    "width": 100,
    "period": 11940,
    "hold": 2006,
    "duration": 8000,
    "scaleEnd": 0.6,
    "phase": 11574
  },
  {
    "left": 140,
    "top": -30,
    "width": 100,
    "period": 11020,
    "hold": 2016,
    "duration": 7056,
    "scaleEnd": 0.7,
    "phase": 10812
  }
]
