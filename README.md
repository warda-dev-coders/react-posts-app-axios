# 🚀 React Posts App (Axios)

This project is part of my React learning journey.
## ✨ Features

- 📄 Fetch posts from JSONPlaceholder API using Axios
- ⏳ Loading state
- ❌ Error handling
- 👀 Show first 10 posts
- 🔄 Show All / Show Less button
- 🎨 Responsive card layout
## 🛠️ Tech Stack

- React
- Axios
- CSS
- JSONPlaceholder API

## 📚 What I Learned

I built this project after completing the same app with the Fetch API. My goal was to understand the difference between Fetch and Axios by implementing both.

During this project, I learned:

- How to fetch data using Axios
- The difference between Fetch API and Axios
- Why Axios uses `response.data`
- Why Fetch requires `response.json()`
- Managing loading and error states
- Displaying API data using `map()`
## 🔍 Fetch vs Axios

### Fetch

```javascript
const response = await fetch(url);
const data = await response.json();
```

### Axios

```javascript
const response = await axios.get(url);
const data = response.data;
```

**My biggest takeaway:**

Axios automatically converts the JSON response into a JavaScript object, so I don't need to call `response.json()` like I do with Fetch.

---

## 🌐 API Used

https://jsonplaceholder.typicode.com/posts

---

## 👩‍💻 Author

**Warda Manzoor**

Frontend Developer | Currently Learning React 🚀


