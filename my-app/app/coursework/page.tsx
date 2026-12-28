import Link from "next/link";
export default function Coursework() {
  return (
    <div className="courses">
      <Link href="/">Miguel Contreras</Link>
      <h1>
        Selected <i>coursework</i>
      </h1>
      <h2>Machine Learning &amp; Data Science</h2>
      <p>
        <span>CS 189</span>Introduction to Machine Learning
      </p>
      <p>
        <span>DATA C140</span>Probability for Data Science
      </p>
      <p>
        <span>DATA 100</span>Principles and Techniques of Data Science
      </p>
      <h2>Computer Science</h2>
      <p>
        <span>CS 61C</span>Great Ideas in Computer Architecture
      </p>
      <p>
        <span>CS 61B</span>Data Structures
      </p>
      <p>
        <span>CS 70</span>Discrete Mathematics and Probability Theory
      </p>
      <h2>Education</h2>
      <p>
        <span>EDUC W161</span>Digital Learning Environments
      </p>
      <p>
        <span>COLWRIT 145</span>Creating Materials for English Language
        Education
      </p>
      <p>
        <span>COLWRIT 121</span>Issues in Teaching English Internationally
      </p>
    </div>
  );
}
