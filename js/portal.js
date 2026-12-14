// Quizene lagres her. Nøklene, som "linux", må stemme med data-quiz i HTML.
// Hvert spørsmål har en liste med svar, og correct forteller om svaret er riktig.
const quizData = {
    filbehandling: [
        {
            question: "Hva er et godt mappenavn?",
            answers: [
                { text: "Nye ting 123", correct: false },
                { text: "Skole - Innleveringer 2026", correct: true },
                { text: "Gjør noe", correct: false }
            ]
        },
        {
            question: "Hva skjer med en slettet fil i papirkurven?",
            answers: [
                { text: "Den slettes alltid med en gang", correct: false },
                { text: "Den kan ofte gjenopprettes", correct: true },
                { text: "Den flyttes til en annen bruker", correct: false }
            ]
        }
    ],
    linux: [
        {
            question: "Hvilken kommando viser hvilken mappe du er i?",
            answers: [
                { text: "ls", correct: false },
                { text: "pwd", correct: true },
                { text: "clear", correct: false }
            ]
        },
        {
            question: "Hva gjør cd ..?",
            answers: [
                { text: "Går tilbake til mappen over", correct: true },
                { text: "Sletter mappen", correct: false },
                { text: "Viser alle filer", correct: false }
            ]
        }
    ],
    brukeradministrasjon: [
        {
            question: "Hvilket passord er best?",
            answers: [
                { text: "Elev1234", correct: false },
                { text: "Et langt og unikt passord", correct: true },
                { text: "Navnet ditt og fødselsåret", correct: false }
            ]
        },
        {
            question: "Hva gjør du hvis en fremmed spør om passordet ditt?",
            answers: [
                { text: "Gir det til personen", correct: false },
                { text: "Sier nei og varsler IT-support", correct: true },
                { text: "Gir halve passordet", correct: false }
            ]
        }
    ],
    ipOgDns: [
        {
            question: "Hva gjør DNS?",
            answers: [
                { text: "Lager filer", correct: false },
                { text: "Oversetter navn til IP-adresser", correct: true },
                { text: "Endrer skjermen", correct: false }
            ]
        },
        {
            question: "Hva er en IP-adresse?",
            answers: [
                { text: "En adresse på nettverket", correct: true },
                { text: "Et personnummer", correct: false },
                { text: "En nettleser", correct: false }
            ]
        }
    ],
    nettverk: [
        {
            question: "Hva bør du sjekke først hvis Wi-Fi ikke virker?",
            answers: [
                { text: "Slette alle filer", correct: false },
                { text: "Sjekke Wi-Fi og flymodus", correct: true },
                { text: "Endre ruteren", correct: false }
            ]
        },
        {
            question: "Hvordan finner du ut om feilen er på din enhet?",
            answers: [
                { text: "Prøve internett på en annen enhet", correct: true },
                { text: "Koble fra alle kabler", correct: false },
                { text: "Slette alt på datamaskinen", correct: false }
            ]
        }
    ]
};

// Finner quiz-skjemaet i HTML og bruker verdien i data-quiz til å velge riktig liste.
document.querySelectorAll("[data-quiz]").forEach((form) => {
    const questions = quizData[form.dataset.quiz];

    // Disse ID-ene kobler JavaScript til spørsmålsteksten, svarområdet og neste-knappen i HTML.
    const questionElement = document.getElementById("question");
    const answerButtons = document.getElementById("answer-buttons");
    const nextButton = document.getElementById("next-btn");
    const result = form.querySelector(".quiz-result");

    // Stopper oppsettet og viser en feilmelding hvis HTML eller spørsmålsdata mangler.
    if (!questions || !questionElement || !answerButtons || !nextButton || !result) {
        console.error(`Quiz-oppsettet mangler for "${form.dataset.quiz}".`);
        return;
    }

    // Disse verdiene husker hvor langt quizen har kommet og hvor mange svar som er riktige.
    let currentQuestionIndex = 0;
    let score = 0;
    let quizComplete = false;

    // Brukes før et nytt spørsmål eller poengsummen vises: skjuler Next og fjerner gamle svar-knapper.
    function resetState() {
        nextButton.style.display = "none";
        while (answerButtons.firstChild) {
            answerButtons.removeChild(answerButtons.firstChild);
        }
    }

    // Kalles når brukeren klikker et svar. Leser data-correct fra knappen,
    // oppdaterer poengsummen, viser riktig svar og låser svarene.
    function selectAnswer(e) {
        const selectedBtn = e.target;
        const isCorrect = selectedBtn.dataset.correct === "true";

        if (isCorrect) {
            score++;
            selectedBtn.classList.add("correct");
        } else {
            selectedBtn.classList.add("incorrect");
        }

        // Går gjennom svar-knappene for å markere fasiten og hindre flere valg.
        Array.from(answerButtons.children).forEach((button) => {
            if (button.dataset.correct === "true") {
                button.classList.add("correct");
            }
            button.disabled = true;
        });

        nextButton.innerHTML = currentQuestionIndex === questions.length - 1
            ? "Show Score"
            : "Next";
        nextButton.style.display = "block";
    }

    // Leser spørsmålet på gjeldende indeks, oppdaterer HTML og lager svar-knappene.
    function showQuestion() {
        let currentQuestion = questions[currentQuestionIndex];
        let questionNo = currentQuestionIndex + 1;
        questionElement.innerHTML = questionNo + ". " + currentQuestion.question;
        resetState();
        result.textContent = "";

        // Henter hvert svar fra quizData. data-correct gjør at selectAnswer kan kontrollere svaret.
        currentQuestion.answers.forEach((answer) => {
            const button = document.createElement("button");
            button.type = "button";
            button.innerHTML = answer.text;
            button.classList.add("btn");
            button.classList.add("answer-button");
            button.dataset.correct = String(answer.correct);
            button.addEventListener("click", selectAnswer);

            answerButtons.appendChild(button);
        });
    }

    // Vises etter siste spørsmål. Viser poengsummen og setter Next-knappen til Play Again.
    function showScore() {
        resetState();
        questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
        result.textContent = questionElement.textContent;
        nextButton.innerHTML = "Play Again";
        nextButton.style.display = "block";
        quizComplete = true;
    }

    // Starter quizen første gang og på nytt: nullstiller poeng og indeks, så vises første spørsmål.
    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        quizComplete = false;
        nextButton.innerHTML = "Next";
        result.textContent = "";
        showQuestion();
    }

    // Kobler Next-knappen til flyten: neste spørsmål, poengsum etter siste spørsmål eller omstart.
    nextButton.addEventListener("click", () => {
        if (quizComplete) {
            startQuiz();
            return;
        }

        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            showQuestion();
            return;
        }

        showScore();
    });

    startQuiz();
});
