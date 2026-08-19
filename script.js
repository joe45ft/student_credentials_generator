const studentNameInput = document.getElementById("studentName");
const generateBtn = document.getElementById("generateBtn");
const results = document.getElementById("results");
const emailOutput = document.getElementById("emailOutput");
const passwordOutput = document.getElementById("passwordOutput");
const errorMessage = document.getElementById("errorMessage");

function normalizeNameForEmail(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ".")
    .replace(/[^a-z0-9._-]/g, "");
}

function normalizeNameForPassword(name) {
  return name.trim().replace(/\s+/g, "");
}

function generateThreeRandomDigits() {
  return Math.floor(100 + Math.random() * 900);
}

function generateCredentials() {
  const rawName = studentNameInput.value.trim();

  if (!rawName) {
    results.classList.add("hidden");
    errorMessage.textContent = "من فضلك اكتب اسم الطالب أولًا.";
    studentNameInput.focus();
    return;
  }

  const emailName = normalizeNameForEmail(rawName);
  const passwordName = normalizeNameForPassword(rawName);

  if (!emailName) {
    results.classList.add("hidden");
    errorMessage.textContent =
      "اسم الإيميل يجب أن يحتوي على حروف إنجليزية أو أرقام.";
    return;
  }

  const randomDigits = generateThreeRandomDigits();

  const email = `${emailName}@video.flow`;
  const password = `123456789${passwordName}${randomDigits}`;

  emailOutput.textContent = email;
  passwordOutput.textContent = password;
  errorMessage.textContent = "";
  results.classList.remove("hidden");
}

generateBtn.addEventListener("click", generateCredentials);

studentNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    generateCredentials();
  }
});

document.querySelectorAll(".copy-btn").forEach((button) => {
  button.addEventListener("click", async () => {
    const targetId = button.dataset.copy;
    const value = document.getElementById(targetId).textContent;

    if (!value) return;

    try {
      await navigator.clipboard.writeText(value);
      const oldText = button.textContent;
      button.textContent = "تم النسخ";
      button.classList.add("copied");

      setTimeout(() => {
        button.textContent = oldText;
        button.classList.remove("copied");
      }, 1200);
    } catch {
      alert("لم يتم النسخ تلقائيًا. يمكنك تحديد النص ونسخه يدويًا.");
    }
  });
});
