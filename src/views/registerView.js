import { html } from "../../lib.js"
import { page } from "../../lib.js";
import { userService } from "../service/userService.js";
import { createSubmitHandler } from "../utils/createSubmitHandler.js";
import { render } from "../utils/render.js"
import { updateNav } from "../utils/navigationUtil.js";

const temp = (handler) => html`
        <section id="register">
          <div class="form" @submit=${handler}>
            <img class="border" src="./images/border.png" alt="" />
            <h2>Register</h2>
            <form class="register-form">
              <input
                type="text"
                name="email"
                id="register-email"
                placeholder="email"
              />
              <input
                type="password"
                name="password"
                id="register-password"
                placeholder="password"
              />
              <input
                type="password"
                name="re-password"
                id="repeat-password"
                placeholder="repeat password"
              />
              <button type="submit">register</button>
              <p class="message">Already registered? <a href="#">Login</a></p>
            </form>
          </div>
        </section>
`
export function showRegisterView(){
    render(temp(createSubmitHandler(onSubmit)));
}

async function onSubmit(data) {
  const email = data.email
  const password = data.password
  const rePass = data["re-password"];

  if(!email || !password){
    return alert("Error");
  }
  if(password !== rePass){
    return alert("Passwords don\'t match")
  }

  await userService.register({email,password});
  page.redirect("/");
  updateNav();
}