const firebaseConfig = {
    apiKey: "AIzaSy........",
    authDomain: "myapp-12345.firebaseapp.com",
    projectId: "myapp-12345",
    storageBucket: "myapp-12345.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abcdef12345"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const db = firebase.firestore();

function createAccount() {

    let name =
        document.getElementById("name").value;

    let email =
        document.getElementById("email").value;

    let password =
        document.getElementById("password").value;

    auth.createUserWithEmailAndPassword(
        email,
        password
    )

        .then((userCredential) => {

            let user = userCredential.user;

            db.collection("users")
                .doc(user.uid)
                .set({
                    name: name,
                    email: email,
                    phone: phone
                });

            document.getElementById("message").innerHTML =
                "✅ Account created successfully";

        })

        .catch((error) => {

            document.getElementById("message").innerHTML =
                error.message;

        });

}