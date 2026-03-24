import { html, nothing, page } from "../../lib.js"
import { dataService } from "../service/dataService.js";
import { render } from "../utils/render.js"
import { userUtils } from "../utils/userUtils.js";

const temp = (data, isOwner, hasUser, likes, hasLiked) => html`
        <section id="details">
          <div id="details-wrapper">
            <img
              id="details-img"
              src=${data.imageUrl}
              alt="example1"
            />
            <div>
              <p id="details-type">${data.type}</p>
              <div id="info-wrapper">
                <div id="details-description">
                  <p id="description">
                    ${data.description}
                  </p>
                  <p id="more-info">
                    ${data.learnMore}
                  </p>
                </div>
              </div>
              <h3>Like Solution:<span id="like">${likes}</span></h3>

              ${hasUser && !isOwner && !hasLiked ? html`
              <div id="action-buttons">
              <a @click=${onLike} data-id=${data._id} href="#" id="like-btn">Like</a>
              </div>` 
              : nothing}

              ${isOwner 
                ? html`
              <div id="action-buttons">
              <a href="/edit/${data._id}" id="edit-btn">Edit</a>
              <a @click=${onDelete} data-id=${data._id} href="" id="delete-btn">Delete</a>
              </div>`
               : nothing}

            </div>
          </div>
        </section>  
`
let currentCtx = null;
export async function showDetailsView(ctx) {
  currentCtx = ctx;

  const id = ctx.params.id;
  const data = await dataService.getItemById(id);

  const userId = userUtils.getUserId();
  const hasUser = !!userId;
  const isOwner = userId ? data._ownerId === userId : false;

  const likes = await dataService.getLikesCount(id);

  let hasLiked = false;
  if (hasUser && !isOwner) {
    const userLikes = await dataService.getUserLike(id, userId);
    hasLiked = userLikes > 0;
  }

  render(temp(data, isOwner, hasUser, likes, hasLiked));
}

async function onLike(e) {
  e.preventDefault();

  const id = e.target.dataset.id;
  await dataService.itemLiked(id);

  showDetailsView(currentCtx);
}

async function onDelete(e){
  e.preventDefault();
  const id = e.target.dataset.id;
  const responce = confirm("delete?");
  if(!responce){
    return
  }
 await dataService.deleteItem(id);
 page.redirect("/dashboard")
}


