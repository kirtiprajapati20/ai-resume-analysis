import { useState, useRef, useEffect } from 'react'
import './App.css'
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import Report from './Report';
import services from './services';

const AnimatedText = ({ text, className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const textRef = useRef(null);
  const words = text.split(' ');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (textRef.current) {
      observer.observe(textRef.current);
    }

    return () => {
      if (textRef.current) {
        observer.unobserve(textRef.current);
      }
    };
  }, []);

  return (
    <span ref={textRef} className={className}>
      {words.map((word, index) => (
        <span
          key={index}
          className={`word-animate ${isVisible ? 'animate' : ''}`}
          style={{
            transitionDelay: `${index * 0.1}s`
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
};

function Upload() {
  const [file, setFile] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState();
  const [mode, setMode] = useState("upload");

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type === "application/pdf" || droppedFile.name.endsWith(".docx"))) {
      handleFileChange({ target: { files: [droppedFile] } });
    }
  };
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0]
    if (selectedFile && (selectedFile.type === 'application/pdf' || selectedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document')) {
      setFile(selectedFile)
    }
  }



  const handleAnalyze = async () => {
    if (!file) return
    setMode("loading");
    try {
      let formData = new FormData()
      formData.append('resume', file)
      const response = await services.ANALYZE_RESUME(formData)
      setAnalysis(response.analysis);
      setMode("result");
    } catch (error) {
      console.error(error)
      setMode("upload");
    }
  }



  return (
    <>
      {mode === "upload" && (<><div className="min-h-screen  flex  items-center  px-8 md:px-20 bg-gradient-to-r from-[#3a1c71] via-[#d76d77] to-[#ffaf7b] text-white">
        {/* Left Content */}
        <div className="px-3">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            <AnimatedText text="Analyze Your Resume" />
            <br />
            with <span className="text-[#62a6ff]"><AnimatedText text="AI-Powered Insights" /></span>
          </h1>
        </div>

        <div className="hidden md:flex flex-col items-center space-y-6 aos-disabled">
          <DotLottieReact
            src="https://lottie.host/a4327710-57cf-4fd0-b241-5db798ae98bc/n0UFB8tZeE.lottie"
            loop
            autoplay
            className="w-[600px] h-[600px]"
          />
        </div>
      </div>
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-10 m-8">
            {/* Left Side - Drag & Drop Upload */}
            <div data-aos="zoom-in-up"
              data-aos-delay="200" className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center justify-center text-center relative border-2 border-dashed border-gray-300 hover:border-blue-500 transition-colors">
              {/* Drag and Drop Area */}
              <div
                onDrop={handleDrop}
                onDragOver={(e) => e.preventDefault()}
                className="w-full h-48 flex flex-col items-center justify-center cursor-pointer"
              >
                <svg
                  className="w-12 h-12 text-gray-400 mb-3"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5.002 5.002 0 0115 8h1a4 4 0 010 8h-1m-4 4v-4m0 0L9 17m3-1l3 3"
                  />
                </svg>

                <p className="text-gray-700 font-medium">
                  Drag & drop your resume here, or
                </p>

                <label className="cursor-pointer mt-2">
                  <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <span className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors inline-block">
                    Choose File
                  </span>
                </label>

                {file && (
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-800">{file.name}</p>
                    <p className="text-xs text-gray-500">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                )}
              </div>

              {/* Analyze Button */}
              <button
                onClick={handleAnalyze}
                disabled={!file || isAnalyzing}
                className={`mt-6 w-full py-3 rounded-md font-semibold text-white transition-all duration-300 ${!file || isAnalyzing
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl'
                  }`}
              >
                {isAnalyzing ? (
                  <span className="flex items-center justify-center">
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Analyzing...
                  </span>
                ) : (
                  'Upload and Analyze'
                )}
              </button>
            </div>

            {/* Right Side - Instructions */}
            <div data-aos="zoom-in-up"
              data-aos-delay="200" className="bg-white rounded-lg shadow-md p-8 flex flex-col justify-center space-y-6">
              <div className=" rounded-lg  p-6 relative">
                <h2 className="text-2xl font-semibold  mb-6">
                  How It Works
                </h2>

                <div className="space-y-6">
                  {/* Step 1 */}
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                        1
                      </div>
                      <div>
                        <h3 className="font-semibold  mb-1">
                          Upload Your Resume
                        </h3>
                        <p className=" text-sm">
                          Upload your resume in PDF or DOCX format. Maximum file size is 10MB.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                        2
                      </div>
                      <div>
                        <h3 className="font-semibold  mb-1">
                          Add Job Description (Optional)
                        </h3>
                        <p className="text-sm">
                          Paste the job description to receive tailored feedback and match analysis.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-semibold">
                        3
                      </div>
                      <div>
                        <h3 className="font-semibold  mb-1">
                          Get Instant Analysis
                        </h3>
                        <p className=" text-sm mb-2">
                          Our AI will analyze your resume and provide detailed feedback on:
                        </p>
                        <ul className="list-disc list-inside  text-sm space-y-1 ml-4">
                          <li>Content and formatting improvements</li>
                          <li>Key skills and qualifications</li>
                          <li>ATS optimization suggestions</li>
                          <li>Job description alignment (if provided)</li>
                          <li>Keyword and requirements matching (if job description is provided)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
      )}
      {mode === "loading" && (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-[#3a1c71] via-[#d76d77] to-[#ffaf7b] text-white">
          <DotLottieReact
            src="https://lottie.host/0d75a819-9b23-42b0-82df-0c965c81742c/lvwX6C8lD2.lottie"
            loop
            autoplay
            className="w-[300px] h-[300px]"
          />
          <h2 className="text-3xl font-semibold mt-4">Analyzing your resume…</h2>
        </div>
      )}

      {mode === "result" && (
        <Report data={analysis} />
      )}
    </>
  )
}

export default Upload
