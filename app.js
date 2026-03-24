import { updateNav } from "./src/utils/navigationUtil.js";
import { page } from "./lib.js";
import { showHomeView } from "./src/views/homeView.js";
import { showCreateView } from "./src/views/createView.js";
import { showDashboardView } from "./src/views/dashboardView.js";
import { showDetailsView } from "./src/views/detailsView.js";
import { showEditView } from "./src/views/editView.js";
import { showLoginView } from "./src/views/loginView.js";
import { showRegisterView } from "./src/views/registerView.js";
import { logout } from "./src/utils/logout.js";

updateNav();

page("/", showHomeView)
page("/dashboard", showDashboardView)
page("/details/:id", showDetailsView)
page("/create", showCreateView)
page("/edit/:id", showEditView)
page("/login", showLoginView)
page("/register", showRegisterView)
page("/logout", logout)

page.start();
