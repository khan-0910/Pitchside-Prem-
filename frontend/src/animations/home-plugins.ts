import { MotionPathPlugin } from "gsap/MotionPathPlugin";

import { gsap } from "./gsap";

// Only the homepage moves things along paths, so the dashboard skips this weight.
gsap.registerPlugin(MotionPathPlugin);
