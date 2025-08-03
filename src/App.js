import React, { useState } from "react";
import * as Survey from "survey-core";
import { Survey as SurveyReact } from "survey-react-ui";
import "survey-core/defaultV2.min.css";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

Survey.StylesManager.applyTheme("defaultV2");

const App = () => {
  const [showResults, setShowResults] = useState(false);
  const [results, setResults] = useState([]);
  const [surveyCompletedData, setSurveyCompletedData] = useState(null);

  const surveyJson = {
    title: "AI Career Recommender",
    description: "Answer a few questions to get tailored career suggestions",
    pages: [
      {
        elements: [
          {
            type: "radiogroup",
            name: "workStyle",
            title: "What work environment do you prefer?",
            choices: ["Remote", "In-office", "Hybrid"]
          },
          {
            type: "checkbox",
            name: "skills",
            title: "What skills do you have or want to develop?",
            choices: ["Coding", "Writing", "Design", "Leadership", "Marketing"]
          },
          {
            type: "radiogroup",
            name: "teamOrSolo",
            title: "Do you enjoy working in teams or independently?",
            choices: ["Teams", "Independently"]
          }
        ]
      }
    ]
  };

  const survey = new Survey.Model(surveyJson);

  const handleComplete = (sender) => {
    const userData = sender.data;
    setSurveyCompletedData(userData);

    const suggestions = [
      {
        title: "Software Developer",
        icon: "💻",
        description:
          "You enjoy problem-solving and coding. A perfect fit for tech development.",
        resumeLink:
          "https://www.indeed.com/career-advice/resume-samples/software-engineer"
      },
      {
        title: "UX Designer",
        icon: "🎨",
        description:
          "Your creative skills are great for improving user experiences.",
        resumeLink:
          "https://www.indeed.com/career-advice/resume-samples/ux-designer"
      },
      {
        title: "Digital Marketer",
        icon: "📈",
        description:
          "You like communication and data. Marketing fits your strengths.",
        resumeLink:
          "https://www.indeed.com/career-advice/resume-samples/marketing"
      }
    ];

    setResults(suggestions);
    setShowResults(true);
  };

  const generatePDF = async () => {
    const element = document.getElementById("result-section");
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    pdf.addImage(imgData, "PNG", 10, 10, 180, 0);
    pdf.save("career-suggestions.pdf");
  };

  const sendEmail = () => {
    alert("This would send an email. (Integrate EmailJS or backend later)");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎯 AI Career Recommender</h1>
      {!showResults ? (
        <div style={styles.surveyWrapper}>
          <SurveyReact model={survey} onComplete={handleComplete} />
        </div>
      ) : (
        <div id="result-section" style={styles.resultsContainer}>
          <h2 style={styles.subtitle}>✨ Your Career Suggestions</h2>
          {results.map((item, idx) => (
            <div key={idx} style={styles.card}>
              <h3 style={styles.cardTitle}>
                {item.icon} {item.title}
              </h3>
              <p style={styles.cardDesc}>{item.description}</p>
              <a
                href={item.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                style={styles.link}
              >
                📄 Resume Tips
              </a>
            </div>
          ))}
          <div style={styles.buttonRow}>
            <button onClick={generatePDF} style={styles.button}>
              📥 Download PDF
            </button>
            <button onClick={sendEmail} style={{ ...styles.button, background: "#28a745" }}>
              📧 Email Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// 💅 Styles
const styles = {
  container: {
    fontFamily: "Segoe UI, sans-serif",
    padding: "30px",
    background: "#f4f7fc",
    minHeight: "100vh"
  },
  title: {
    textAlign: "center",
    color: "#2c3e50",
    fontSize: "2.4rem",
    marginBottom: "20px"
  },
  surveyWrapper: {
    maxWidth: "800px",
    margin: "0 auto",
    background: "#ffffff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.05)"
  },
  resultsContainer: {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "25px"
  },
  subtitle: {
    fontSize: "1.8rem",
    color: "#34495e",
    marginBottom: "25px",
    textAlign: "center"
  },
  card: {
    background: "#fff",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
    marginBottom: "20px",
    transition: "transform 0.2s ease",
    borderLeft: "6px solid #007bff"
  },
  cardTitle: {
    fontSize: "1.3rem",
    marginBottom: "10px",
    color: "#2c3e50"
  },
  cardDesc: {
    fontSize: "1rem",
    marginBottom: "10px",
    color: "#555"
  },
  link: {
    textDecoration: "none",
    color: "#007bff",
    fontWeight: "500"
  },
  buttonRow: {
    marginTop: "30px",
    display: "flex",
    justifyContent: "center",
    gap: "20px"
  },
  button: {
    padding: "10px 20px",
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "1rem",
    transition: "background 0.3s ease"
  }
};

export default App;
