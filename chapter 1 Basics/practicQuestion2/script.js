const details = {
    id: "sharadhakhapra",
    fullname : "Sharadha Khapra",
    posts: 195,
    followers: 567,
    followings: 4,
    src : "https://www.sarkarinaukriexams.com/images/bio/1696155276-bio.png",
    exp: "Apna Collage | Ex-Microsoft , DRDO",
    msg: "To educate someone is the highest privilege"
}


const img = document.querySelector(".container img");
const title = document.querySelector(".title");
const posts = document.querySelector(".posts");
const followers = document.querySelector(".followers");
const followings = document.querySelector(".followings");
const fullname = document.querySelector(".name");
const attherate = document.querySelector(".attherate");
const heading = document.querySelector(".Enterprenur .heading");
const exp = document.querySelector(".Enterprenur .exp");
const msg = document.querySelector(".Enterprenur .msg");


img.src = details["src"];
title.innerHTML = `<h4>${details["id"]}<h4/>`;
posts.innerHTML = `<p>${details["posts"]} Posts`;
followers.innerHTML = `<p>${details["followers"]} followers`;
followings.innerHTML = `<p>${details["followings"]} followings`;

fullname.innerHTML = `<h5>${details["fullname"]}<h5/>`
attherate.innerHTML = `@${details["id"]}`

exp.innerHTML = `<p>${details["exp"]}`
msg.innerHTML = `<p>${details["msg"]}`