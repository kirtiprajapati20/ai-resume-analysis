import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";

const Report = ({ data }) => {
  console.log(data)
  const atsScore = data.atsScore;
  const formatScore = data.formattingScore;
  const sectionScore = data.sectionScore;

  return (
    <div className="min-h-screen bg-[#eee] p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">

        <div data-aos="zoom-in-up"
          data-aos-delay="200" className="bg-[#F9FAFB] rounded-2xl p-6 shadow-md border border-gray-200 
    transition-all duration-300 hover:border-[#00B4DB] hover:shadow-lg">

          <h2 className="text-2xl font-semibold mb-6">ATS Score</h2>
          <div className="flex flex-col items-center justify-center">
            <div className="w-40 h-40 mb-4">
              <CircularProgressbar
                value={atsScore}
                text={`${atsScore}`}
                styles={buildStyles({
                  textColor: "red",
                  backgroundColor: "#00B4DB",
                  trailColor: '#d6d6d6',
                  textSize: "24px",
                  pathColor: `#00B4DB`,
                })}
              />
            </div>
            <p className="text-red-500 font-semibold text-lg">
              {atsScore < 70 ? "Needs Improvement" : "Good"}
            </p>
          </div>
        </div>

        <div data-aos="zoom-in-up"
          data-aos-delay="300" className="bg-[#F9FAFB] rounded-2xl p-6 shadow-md border border-gray-200  transition-all duration-300 hover:border-[#00B4DB] hover:shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Format Analysis</h2>

          <div className="bg-[#eee]  rounded-xl p-4 mb-4 border-l-4 border-cyan-400">
            <p className="text-gray-500 text-sm mb-1">Format Score</p>
            <h3 className="text-3xl font-semibold">{formatScore}%</h3>
          </div>

          <div className="bg-[#eee] rounded-xl p-4 border-l-4 border-cyan-400">
            <p className="text-gray-500 text-sm mb-1">Section Score</p>
            <h3 className="text-3xl font-semibold">{sectionScore}%</h3>
          </div>
        </div>

        <div data-aos="zoom-in-up"
          data-aos-delay="300" className="bg-[#F9FAFB] rounded-2xl p-6 shadow-md border border-gray-200 col-span-1 md:col-span-2  transition-all duration-300 hover:border-[#00B4DB] hover:shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Skill Match</h2>
          <p className="text-gray-400">
            Your resume matches {data.skillMatchScore}% of required skills for this job.
          </p>
        </div>

        <div className="bg-[#F9FAFB] rounded-2xl p-6 shadow-md border border-gray-200  transition-all duration-300 hover:border-[#00B4DB] hover:shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Missing Keyword</h2>

          <ul className="text-gray-400 list-disc pl-6 space-y-1">
            {(data.missingKeywords || []).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="bg-[#F9FAFB] rounded-2xl p-6 shadow-md border border-gray-200  transition-all duration-300 hover:border-[#00B4DB] hover:shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Missing Skills</h2>

          <ul className="text-gray-400 list-disc pl-6 space-y-1">
            {(data.missingSkills || []).map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>


        <div data-aos="zoom-in-up"
          data-aos-delay="200" className="bg-[#F9FAFB] rounded-2xl p-6 shadow-md border border-gray-200 col-span-1 md:col-span-2  transition-all duration-300 hover:border-[#00B4DB] hover:shadow-lg">
          <h2 className="text-2xl font-semibold mb-4">Improvements</h2>
          <p className="text-gray-400">
            {data.improvements}
          </p>
        </div>
      </div>

    </div>
  );
};
export default Report;