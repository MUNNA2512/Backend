const express = require('express')
require('dotenv').config()
const app = express()

const githubData={
  "login": "MUNNA2512",
  "id": 185688372,
  "node_id": "U_kgDOCxFhNA",
  "avatar_url": "https://avatars.githubusercontent.com/u/185688372?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/MUNNA2512",
  "html_url": "https://github.com/MUNNA2512",
  "followers_url": "https://api.github.com/users/MUNNA2512/followers",
  "following_url": "https://api.github.com/users/MUNNA2512/following{/other_user}",
  "gists_url": "https://api.github.com/users/MUNNA2512/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/MUNNA2512/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/MUNNA2512/subscriptions",
  "organizations_url": "https://api.github.com/users/MUNNA2512/orgs",
  "repos_url": "https://api.github.com/users/MUNNA2512/repos",
  "events_url": "https://api.github.com/users/MUNNA2512/events{/privacy}",
  "received_events_url": "https://api.github.com/users/MUNNA2512/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": "munna kumar",
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 16,
  "public_gists": 0,
  "followers": 0,
  "following": 1,
  "created_at": "2024-10-20T12:20:59Z",
  "updated_at": "2025-09-28T09:46:12Z"
}



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get("/munna" ,(req,res)=>{
    res.send("Hello  from Munna!")
})

app.get("/login" ,(req,res)=>{
    res.send("<h1>This is login page</h1>")
})
app.get("/youtube" ,(req,res)=>{
    res.send("<h2> hello from youtube </h2>")
})
app.get("/github" , (req,res)=>{
  res.json(githubData)
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})
