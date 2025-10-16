
import supabase from "./config.js";

let regForm = document.getElementById('regForm');
let semail = document.getElementById('exampleInputEmail1');
let spassword = document.getElementById('exampleInputPassword1');
let sname = document.getElementById('username');
let scontact = document.getElementById('usercontact');

async function signup(e) {
  e.preventDefault();
  try {
    if (!semail.value) {
      alert('Please enter your email');
      return;
    }
    if (!spassword.value) {
      alert('Please enter your password');
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: semail.value,
      password: spassword.value,
      options: {
        data: {
          phone: scontact.value,
          name: sname.value,
        },
      },
    });

    if (data) {
      console.log(data);
      location.href = 'home.html';
    }

    if (error) {
      console.error(error.message);
    }
  } catch (err) {
    console.log(err);
  }
}

regForm.addEventListener('submit', signup);
