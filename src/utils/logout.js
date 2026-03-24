import { page } from "../../lib.js";
import { userService } from "../service/userService.js";
import { updateNav } from "./navigationUtil.js";

export async function logout() {
    await userService.logout();
    updateNav();
    page.redirect("/");
}