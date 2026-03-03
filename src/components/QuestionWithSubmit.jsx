import { useEffect, useState } from "react";
import { QuestionsData } from "./QuestionsData";

export default function QuestionsWithSubmit() {
  const [score, setScore] = useState("");
  const [myAnswers, setmyAnswers] = useState(["", "", "", ""]);
  const [isSubmitted, setisSubmitted] = useState(false);
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    let questionsList = QuestionsData;

    let shuffle = questionsList.sort(() => Math.random() - 0.5);
    setQuestions(shuffle);
  }, []);

  function checkit(index, answer) {
    //  alert(answer)
    let answerlist = [...myAnswers];

    answerlist[index] = answer;
    // console.log(answerlist)
    setmyAnswers(answerlist);
  }

  function submitit() {
    // console.log(myAnswers);
    let sum = 0;
    questions.forEach((question, index) => {
      if (question.correct == myAnswers[index]) {
        sum = sum + 1;
        console.log(sum);
      } else {
        sum = sum + 0;
        console.log(sum);
      }
    });
    setScore(sum);
    setisSubmitted(true);
  }

  const [currentpage, setCurrentPage] = useState(1);
  const perPageELements = 3;
  const totalPages = Math.ceil(questions.length / perPageELements);
  const start = (currentpage - 1) * perPageELements;

  const end = currentpage * perPageELements;

  let currentQuestions = questions.slice(start, end);
  // console.log(currentQuestions);

  function handlePage(el) {
    setCurrentPage(el);
  }
  return (
    <div>
      {isSubmitted && (
        <p id="des">
           ULTRA HARD MODE COMPLETE 💀
          <br />
          <p id="score"> You Scored : {score}/300</p>
        </p>
      )}
      {!isSubmitted && questions.length > 0 && (
        <div style={{ marginBottom: "300px" }}>
          <h1 id="heading" className="btn-shine">
            Attempt all questions at the toughest difficulty level.
             Designed to test deep knowledge and critical thinking.
          </h1>
          {currentQuestions.map((question, index) => {
            const globalIndex = start + index;
            return (
            <div key={question.id ?? globalIndex}>
              <center>
                <p className="question">➡ {question.title}</p>
                <div className="radio-input">
                  <div>
                    {" "}
                    <label className="label">
                      <input
                        id="value-1"
                        onChange={() => checkit(globalIndex, "a")}
                        type="radio"
                        name={`all_${globalIndex}`}
                        checked={myAnswers[globalIndex] === "a"}
                      />
                      <p className="optionss"> {question.a}</p>
                    </label>
                  </div>
                  <div>
                    {" "}
                    <label className="label">
                      <input
                        id="value-2"
                        onChange={() => checkit(globalIndex, "b")}
                        type="radio"
                        name={`all_${globalIndex}`}
                        checked={myAnswers[globalIndex] === "b"}
                      />
                      <p className="optionss"> {question.b}</p>
                    </label>
                  </div>
                  <div>
                    {" "}
                    <label className="label">
                      <input
                        id="value-3"
                        onChange={() => checkit(globalIndex, "c")}
                        type="radio"
                        name={`all_${globalIndex}`}
                        checked={myAnswers[globalIndex] === "c"}
                      />
                      <p className="optionss"> {question.c}</p>
                    </label>
                  </div>
                  <div>
                    {" "}
                    <label className="label">
                      <input
                        id="value-4"
                        onChange={() => checkit(globalIndex, "d")}
                        type="radio"
                        name={`all_${globalIndex}`}
                        checked={myAnswers[globalIndex] === "d"}
                      />
                      <p className="optionss"> {question.d}</p>
                    </label>
                  </div>
                </div>
              </center>
            </div>
          );
          })}

          <br />
          <br />
          <br />
          <div id="boxButtons">
            <button
              className="button"
              disabled={currentpage == 1}
              onClick={() => handlePage(currentpage - 1)}
            >
              Pre
            </button>

            {/* {[...Array(totalPages)].map((_, index) => (
              <button
                id="buttonPag"
                onClick={() => handlePage(index + 1)}
                className={currentpage - 1 == index ? "highlight" : ""}
              >
                {index + 1}
              </button>
            ))} */}
            <button
              className="button"
              disabled={currentpage == totalPages}
              onClick={() => handlePage(currentpage + 1)}
            >
              Next
            </button>
          </div>
          <br />
          <br />
          <center>
            <div>
              <button style={{ marginLeft: "-10px" }} onClick={submitit}>
                Result
              </button>
            </div>
          </center>
        </div>
      )}
    </div>
  );
}
