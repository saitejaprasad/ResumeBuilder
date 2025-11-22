import react from "react";
import { useState } from "react";

function HomePage() {
  const [formData, setFormData] = useState({
    companyName: "",
    applyAs: "Fresher",
    coverLetterTone: "formal",
    jobDescription: "",
    currentResume: "",
  });

  const [geminiResponse, setGeminiResponse] = useState("");
  async function handleChange() {
    console.log("Form Data:", formData);
    const prompt = `
        You are a professional career coach and resume optimization expert. 
Your task is to generate a personalized cover letter, improve the resume content, 
and provide an ATS (Applicant Tracking System) analysis.

Inputs:
- Company Name: ${formData.companyName}
- Experience Level: ${formData.applyAs}  (Fresher / Experienced)
- Job Description: ${formData.jobDescription}
- Current Resume: ${formData.currentResume} (If empty, assume no resume exists and create a draft)
- Preferred Tone: ${formData.coverLetterTone}

Output (format clearly in sections):

1. Tailored Cover Letter  
   - Write a professional cover letter addressed to ${formData.companyName}.  
   - Use the specified tone: ${formData.coverLetterTone}.  
   - Highlight relevant skills and experiences based on the job description.  

2. Updated Resume Content  
   - Suggest optimized resume summary, bullet points, and skills tailored to ${formData.jobDescription}.  
   - Ensure the content is concise, achievement-focused, and ATS-friendly.  

3. Keyword Match Analysis  
   - Extract the most important keywords from the job description.  
   - Check if they exist in the provided resume (if given).  
   - List missing keywords that should be added.  

4. ATS Score Estimate (0–100)  
   - Provide a rough ATS match score for the current resume against the job description.  
   - Explain the reasoning briefly (e.g., missing keywords, formatting issues, irrelevant content).  

Ensure the response is structured, clear, and easy to display in a React app. 
        `;
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";
    const options = {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-goog-api-key": "",
      },
      body: `{"contents": [{ "parts": [{ "text": "${prompt}" }]}]}`,
    };
    try {
      const response = await fetch(url, options);
      const data = await response.json();
      console.log("generate: ", data.candidates[0].content.parts[0].text);
      setGeminiResponse(data.candidates[0].content.parts[0].text);
    } catch (error) {
      console.error("Error:", error);
    }
  }

  return (
    <>
      <div className="home-container">
        <h1>Welcome to the Resume Builder</h1>
        <p>Create and customize your resume with ease.</p>
      </div>
      <form>
        <div className="mb-3">
          <label for="exampleInputEmail1" className="form-label">
            Compnay name
          </label>
          <input
            type="text"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            value={formData.companyName}
            onChange={(e) =>
              setFormData({ ...formData, companyName: e.target.value })
            }
          />
          <div id="emailHelp" className="form-text">
            company your applying to .
          </div>
        </div>

        <div>
          <label htmlFor="ApplyAs" className="form-label">
            Applying as
          </label>

          <select
            className="form-select form-select-sm"
            aria-label="Small select example"
            id="ApplyAs"
            value={formData.applyAs}
            onChange={(e) =>
              setFormData({ ...formData, applyAs: e.target.value })
            }
          >
            <option value="Fresher">Fresher</option>
            <option value="Experienced">Experiecnced</option>
          </select>
          <div id="emailHelp" className="form-text">
            are you applying as a fresher/experienced person.
          </div>
        </div>

        <div>
          <label htmlFor="coverlatter" className="form-label">
            cover latter tone
          </label>

          <select
            className="form-select form-select-sm"
            aria-label="Small select example"
            id="coverlatter"
            value={formData.coverLetterTone}
            onChange={(e) =>
              setFormData({ ...formData, coverLetterTone: e.target.value })
            }
          >
            <option value="faraml">formal</option>
            <option value="informal">informal</option>
            <option value="casul">casual</option>
          </select>
          <div id="emailHelp" className="form-text">
            select tone for your cover latter.
          </div>
        </div>

        <div className="mb-3 form-check">
          <label className="form-check-label" htmlFor="jobDis">
            enter your job discription
          </label>
          <textarea
            className="form-control"
            id="jobDis"
            rows="3"
            placeholder="Cover Letter"
            value={formData.jobDescription}
            onChange={(e) =>
              setFormData({ ...formData, jobDescription: e.target.value })
            }
          ></textarea>
        </div>

        <div className="mb-3 form-check">
          <label className="form-check-label" htmlFor="currentResume">
            current resume
          </label>
          <textarea
            className="form-control"
            id="currentResume"
            rows="3"
            placeholder="Cover Letter"
            value={formData.currentResume}
            onChange={(e) =>
              setFormData({ ...formData, currentResume: e.target.value })
            }
          ></textarea>
        </div>
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleChange}
        >
          generate cover latter
        </button>
      </form>
      <div>
        <h2>Generated Response:</h2>
        {geminiResponse && (
          <div
            className="gemini-response"
            style={{
              padding: "20px",
              backgroundColor: "#f4f4f9",
              borderRadius: "12px",
              boxShadow: "0 6px 12px rgba(0, 0, 0, 0.15)",
              fontFamily: "Roboto, sans-serif",
            }}
          >
            {geminiResponse.split("\n\n").map((section, index) => {
              const [title, ...content] = section.split("\n");
              return (
                <div
                  key={index}
                  className="response-section"
                  style={{
                    marginBottom: "24px",
                    padding: "20px",
                    backgroundColor: "#ffffff",
                    borderRadius: "8px",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                    borderLeft: "4px solid #007bff",
                  }}
                >
                  <h3
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      color: "#2c3e50",
                      marginBottom: "12px",
                    }}
                  >
                    {title}
                  </h3>
                  <p
                    style={{
                      lineHeight: "1.8",
                      color: "#34495e",
                      fontSize: "16px",
                      margin: 0,
                    }}
                  >
                    {content.join(" ")}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}

export default HomePage;
