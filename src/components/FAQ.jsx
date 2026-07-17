import { GoogleGenerativeAI } from "@google/generative-ai";
import { useState } from "react";

function FAQ() {
  const [faqContent, setFaqContent] = useState([]);
  const [isFaqLoading, setIsFaqLoading] = useState(false);

  const generateFAQ = async () => {
    try {
      setIsFaqLoading(true);

      const genAI = new GoogleGenerativeAI(
        import.meta.env.VITE_GEMINI_API_KEY
      );

      const model = genAI.getGenerativeModel({
        model: "gemini-2.5-flash",
      });

      const result = await model.generateContent(`
Return ONLY a JSON array.

Example:
[
  {
    "question":"What services do you provide?",
    "answer":"We provide software development services."
  }
]

Generate 5 FAQs for an IT company.
`);

      let text = result.response.text();

      text = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const data = JSON.parse(text);

      setFaqContent(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate FAQ");
    } finally {
      setIsFaqLoading(false);
    }
  };

  return (
    <section
      id="faq"
      className="py-20 bg-gray-100 min-h-screen px-6"
    >
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">
          Frequently Asked Questions
        </h1>

        <div className="text-center mb-10">
          <button
            onClick={generateFAQ}
            className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition"
          >
            Generate FAQ
          </button>
        </div>

        {isFaqLoading ? (
          <p className="text-center text-lg">Loading...</p>
        ) : (
          <div className="space-y-6">
            {faqContent.map((item, index) => (
              <div
                key={index}
                className="bg-white shadow-md rounded-xl p-6"
              >
                <h2 className="text-xl font-semibold text-blue-700">
                  {item.question}
                </h2>

                <p className="text-gray-700 mt-2">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default FAQ;