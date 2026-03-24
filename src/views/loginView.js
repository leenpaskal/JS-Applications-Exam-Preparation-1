import { html, page } from "../../lib.js"
import { render } from "../utils/render.js"
import { createSubmitHandler } from "../utils/createSubmitHandler.js";
import { userService } from "../service/userService.js";
import { updateNav } from "../utils/navigationUtil.js";

const temp = (handler) => html`
        <section id="login">
          <div class="form">
            <img class="border" src="./images/border.png" alt="" />
            <h2>Login</h2>
            <form class="login-form" @submit=${handler}>
              <input type="text" name="email" id="email" placeholder="email" />
              <input
                type="password"
                name="password"
                id="password"
                placeholder="password"
              />
              <button type="submit">login</button>
              <p class="message">
                Not registered? <a href="#">Create an account</a>
              </p>
            </form>
          </div>
        </section>
`

export function showLoginView(){
    render(temp(createSubmitHandler(onSubmit)));
}

async function onSubmit({email, password}) {
  if(!email || !password){
    return alert("error");
  }

  await userService.login({email, password});
  updateNav()
  page.redirect("/")
}