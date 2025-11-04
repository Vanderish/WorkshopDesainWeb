document.addEventListener('DOMContentLoaded', () => {
    // kalkulator
    (function() {
        const num1El = document.getElementById('num1');
        const num2El = document.getElementById('num2');
        const hasilEl = document.getElementById('hasil');

        function getNumbers() {
            const n1 = parseFloat(num1El.value) || 1;
            const n2 = parseFloat(num2El.value) || 0;
            return { n1, n2 };
        }

        document.getElementById('tambah').addEventListener('click', () => {
            const { n1, n2 } = getNumbers();
            hasilEl.textContent = n1 + n2;
        });

        document.getElementById('kurang').addEventListener('click', () => {
            const { n1, n2 } = getNumbers();
            hasilEl.textContent = n1 - n2;
        });

        document.getElementById('kali').addEventListener('click', () => {
            const { n1, n2 } = getNumbers();
            hasilEl.textContent = n1 * n2;
        });

        document.getElementById('bagi').addEventListener('click', () => {
            const { n1, n2 } = getNumbers();
            if (n2 === 0) {
                hasilEl.textContent = 'Error! (Bagi 0)';
            } else {
                hasilEl.textContent = n1 / n2;
            }
        });
    })();

    // daftar belanja
    (function() {
        const itemForm = document.getElementById('itemForm');
        const itemInput = document.getElementById('itemInput');
        const shoppingList = document.getElementById('shoppingList');
        
        if (!itemForm) return;

        let items = JSON.parse(localStorage.getItem('shoppingItems')) || [];

        function saveItems() {
            localStorage.setItem('shoppingItems', JSON.stringify(items));
        }

        function renderList() {
            shoppingList.innerHTML = '';
            items.forEach((itemText, index) => {
                const li = document.createElement('li');
                const textNode = document.createTextNode(itemText);
                li.appendChild(textNode);
                
                const deleteBtn = document.createElement('button');
                deleteBtn.textContent = 'Hapus';
                deleteBtn.classList.add('delete-btn');
                deleteBtn.dataset.index = index;
                li.appendChild(deleteBtn);
                
                shoppingList.appendChild(li);
            });
        }

        itemForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const newItemText = itemInput.value.trim();
            if (newItemText !== '') {
                items.push(newItemText);
                saveItems();
                renderList();
                itemInput.value = '';
                itemInput.focus();
            }
        });

        shoppingList.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                const index = parseInt(e.target.dataset.index, 10);
                items.splice(index, 1);
                saveItems();
                renderList();
            }
        });

        renderList();
    })();

    // jam digital dan kalender
    (function() {
        const clockEl = document.getElementById('digital-clock');
        const dateEl = document.getElementById('digital-date');

        // Cek jika elemennya ada
        if (!clockEl || !dateEl) return;

        // Array untuk nama hari dan bulan dalam Bahasa Indonesia
        const namaHari = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
        const namaBulan = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

        // Fungsi helper untuk menambahkan '0' di depan angka < 10
        function padZero(num) {
            return num < 10 ? '0' + num : num;
        }

        function updateTime() {
            const now = new Date();
            
            // 1. Update Jam (HH:MM:SS)
            const hours = padZero(now.getHours());
            const minutes = padZero(now.getMinutes());
            const seconds = padZero(now.getSeconds());
            clockEl.textContent = `${hours}:${minutes}:${seconds}`;
            
            // 2. Update Tanggal (Senin, 23 September 2025)
            const dayName = namaHari[now.getDay()];
            const dayDate = now.getDate();
            const monthName = namaBulan[now.getMonth()];
            const year = now.getFullYear();
            dateEl.textContent = `${dayName}, ${dayDate} ${monthName} ${year}`;
        }

        setInterval(updateTime, 1000);
        updateTime(); 
    })();

    // quiz interaktif
    (function() {
        // 1. Data Pertanyaan (Array of Objects)
        const questions = [
            {
                question: "Apa singkatan dari HTML?",
                answers: [
                    { text: "HyperText Markup Language", correct: true },
                    { text: "HighText Machine Language", correct: false },
                    { text: "Hyperlink and Text Markup", correct: false },
                    { text: "Home Tool Markup Language", correct: false }
                ]
            },
            {
                question: "Manakah yang digunakan untuk styling web?",
                answers: [
                    { text: "HTML", correct: false },
                    { text: "jQuery", correct: false },
                    { text: "CSS", correct: true },
                    { text: "PHP", correct: false }
                ]
            },
            {
                question: "Apa singkatan dari JS?",
                answers: [
                    { text: "JavaServer", correct: false },
                    { text: "JavaScript", correct: true },
                    { text: "JustScript", correct: false },
                    { text: "JQueryScript", correct: false }
                ]
            },
            {
                question: "Manakah yang BUKAN tipe data primitif di JavaScript?",
                answers: [
                    { text: "String", correct: false },
                    { text: "Number", correct: false },
                    { text: "Boolean", correct: false },
                    { text: "Array", correct: true }
                ]
            },
            {
                question: "Operator '===' digunakan untuk mengecek...",
                answers: [
                    { text: "Hanya nilai (value)", correct: false },
                    { text: "Nilai (value) DAN Tipe data", correct: true },
                    { text: "Hanya tipe data", correct: false },
                    { text: "Assignment (penetapan nilai)", correct: false }
                ]
            }
        ];

        // 2. Pilih Elemen DOM
        const quizContainer = document.getElementById('quiz-container');
        const questionEl = document.getElementById('question');
        const answerButtonsEl = document.getElementById('answer-buttons');
        const nextBtn = document.getElementById('next-btn');
        const resultContainer = document.getElementById('result-container');
        const scoreEl = document.getElementById('score');
        const restartBtn = document.getElementById('restart-btn');

        // Cek jika elemennya ada
        if (!quizContainer) return;

        // 3. Variabel Status (State)
        let currentQuestionIndex = 0;
        let score = 0;

        // 4. Fungsi Utama
        function startQuiz() {
            currentQuestionIndex = 0;
            score = 0;
            resultContainer.classList.add('hidden'); // Sembunyikan hasil
            quizContainer.classList.remove('hidden'); // Tampilkan kuis
            nextBtn.style.display = 'none'; // Sembunyikan tombol next
            showQuestion();
        }

        function showQuestion() {
            resetState();
            
            const currentQuestion = questions[currentQuestionIndex];
            questionEl.textContent = currentQuestion.question;

            currentQuestion.answers.forEach(answer => {
                const button = document.createElement('button');
                button.textContent = answer.text;
                button.classList.add('btn');
                
                if (answer.correct) {
                    button.dataset.correct = answer.correct;
                }
                
                button.addEventListener('click', selectAnswer);
                answerButtonsEl.appendChild(button);
            });
        }

        function resetState() {
            // Sembunyikan tombol next
            nextBtn.style.display = 'none';
            // Hapus semua tombol jawaban sebelumnya
            while (answerButtonsEl.firstChild) {
                answerButtonsEl.removeChild(answerButtonsEl.firstChild);
            }
        }

        function selectAnswer(e) {
            const selectedBtn = e.target;
            const isCorrect = selectedBtn.dataset.correct === 'true';

            if (isCorrect) {
                score++; // Tambah skor jika benar
            }

            // Beri warna hijau/merah pada semua tombol
            Array.from(answerButtonsEl.children).forEach(button => {
                if (button.dataset.correct === 'true') {
                    button.classList.add('correct');
                } else {
                    button.classList.add('wrong');
                }
                button.disabled = true; // Matikan tombol setelah dipilih
            });

            // Tampilkan tombol 'Berikutnya'
            nextBtn.style.display = 'block';
        }

        function showResult() {
            quizContainer.classList.add('hidden'); // Sembunyikan kuis
            resultContainer.classList.remove('hidden'); // Tampilkan hasil
            scoreEl.textContent = `${score} dari ${questions.length}`;
        }

        function handleNextButton() {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                showQuestion();
            } else {
                // Kuis selesai
                showResult();
            }
        }

        // 5. Event Listeners
        nextBtn.addEventListener('click', handleNextButton);
        restartBtn.addEventListener('click', startQuiz);

        // 6. Mulai Kuis saat halaman dimuat
        startQuiz();
    })();

});