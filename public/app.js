// ======================= SIGNUP =======================
async function signup() {
  const fName = document.getElementById("fName").value;
  const lName = document.getElementById("lName").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!fName || !lName || !email || !password) {
    alert("Please fill all fields!");
    return;
  }

  try {
    const res = await axios.post("http://localhost:3000/signup", {
      fName, lName, email, password
    });

    alert(res.data.message || "Signup successful!");
    window.location.href = "signin.html";
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Signup failed!");
  }
}

// ======================= SIGNIN =======================
async function signin() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill all fields!");
    return;
  }

  try {
    const res = await axios.post("http://localhost:3000/signin", {
      email,
      password,
    });

    alert(res.data.message || "Signin successful!");

    // ✅ Store the user's email in localStorage
    localStorage.setItem("userEmail", res.data.user.email);

    // Redirect to homepage after successful login
    window.location.href = "index.html";
  } catch (err) {
    console.error(err);
    alert(err.response?.data?.message || "Signin failed!");
  }
}



async function addBlog() {
  const blogTitle = document.getElementById("blogTitle").value;
  const blogDescripation = document.getElementById("blogDescripation").value;
  const autherName = document.getElementById("autherName").value;
  const userEmail = localStorage.getItem("userEmail"); // ✅ current logged-in user

  if (!blogTitle || !blogDescripation || !autherName) {
    alert("Please fill all fields");
    return;
  }

  try {
    const res = await axios.post("http://localhost:3000/add-blog", {
      blogTitle,
      blogDescripation,
      autherName,
      userEmail,
    });

    alert(res.data.message);

    document.getElementById("blogTitle").value = "";
    document.getElementById("blogDescripation").value = "";
    document.getElementById("autherName").value = "";

    loadBlogs();


  } catch (err) {
    console.error(err);
  }
}


async function loadBlogs() {
  const userEmail = localStorage.getItem("userEmail");
  if (!userEmail) {
    alert("Please sign in first!");
    window.location.href = "signin.html";
    return;
  }

  try {
    const res = await axios.get(`http://localhost:3000/user-blogs/${userEmail}`);
    const blogs = res.data;
    const blogsDiv = document.getElementById("blogs");
    blogsDiv.innerHTML = "";

    if (blogs.length === 0) {
      blogsDiv.innerHTML = "<p>No blogs yet!</p>";
      return;
    }

    blogs.forEach((blog) => {
      const blogHTML = `
        <div class="blog">
          <h3>${blog.blogTitle}</h3>
          <p>${blog.blogDescripation}</p>
          <small><strong>${blog.autherName}</strong></small>
        </div>
      `;
      blogsDiv.innerHTML += blogHTML;
    });
  } catch (err) {
    console.error(err);
  }
}


// load blogs on page open
loadBlogs();
