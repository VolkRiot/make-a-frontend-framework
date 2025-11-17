import { init } from "./framework";
import { User } from "./src/user";

const firstName = "Bender";
const lastName = "Rodriguez";

init("#app", User({ firstName, lastName }));
