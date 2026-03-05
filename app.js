import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.4/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  serverTimestamp,
  query,
  orderBy
} from "https://www.gstatic.com/firebasejs/10.12.4/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDH9dzg6YqoSwyqF7x3hmnnw0eaIO0iMwU",
  authDomain: "bult-lab.firebaseapp.com",
  projectId: "bult-lab",
  storageBucket: "bult-lab.firebasestorage.app",
  messagingSenderId: "770000246931",
  appId: "1:770000246931:web:22e316a4a6349ab2b59566",
  measurementId: "G-K0YFEN2EHB"
};

// Firebase инициализациясы
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// DOM элементтері
const studentName = document.getElementById("studentName");
const taskName = document.getElementById("taskName");
const score = document.getElementById("score");
const comment = document.getElementById("comment");
const btnAdd = document.getElementById("btnAdd");
const btnLoad = document.getElementById("btnLoad");
const list = document.getElementById("list");

// "feedback" коллекциясы
const feedbackCol = collection(db, "feedback");

// Кері байланыс қосу
btnAdd.addEventListener("click", async () => {
  const name = studentName.value.trim();
  const task = taskName.value.trim();
  const feedbackScore = Number(score.value);
  const teacherComment = comment.value.trim();

  // Валидация
  if (!name || !task || !feedbackScore || !teacherComment) {
    alert("Барлық өрісті дұрыс толтырыңыз!");
    return;
  }

  try {
    await addDoc(feedbackCol, {
      studentName: name,
      taskName: task,
      score: feedbackScore,
      comment: teacherComment,
      createdAt: serverTimestamp() // Жасалған уақыт
    });

    alert("Кері байланыс сәтті қосылды!");
    studentName.value = "";
    taskName.value = "";
    score.value = "";
    comment.value = "";
  } catch (err) {
    console.error(err);
    alert("Қате: кері байланыс қосылмады!");
  }
});

// Кері байланыстарды оқу
btnLoad.addEventListener("click", async () => {
  list.innerHTML = "";

  try {
    const snapshot = await getDocs(feedbackCol);

    snapshot.forEach((doc) => {
      const data = doc.data();
      const li = document.createElement("li");
      li.textContent = `${data.studentName} | ${data.taskName} | ${data.score} балл | Пікір: ${data.comment} | ${new Date(data.createdAt.seconds * 1000).toLocaleString()}`;
      list.appendChild(li);
    });

    if (snapshot.size === 0) {
      list.innerHTML = "<li>Дерек жоқ</li>";
    }
  } catch (err) {
    console.error(err);
    alert("Қате: деректер оқылмады!");
  }
});