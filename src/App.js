import React, { useState } from 'react';
import './App.css';

function App() {
  // State variables
const [currentCgpa, setCurrentCgpa] = useState('7.2');  // Changed from 3.2
const [currentCredits, setCurrentCredits] = useState('60');
const [newCredits, setNewCredits] = useState('18');
const [expectedSgpa, setExpectedSgpa] = useState('8.5'); // Changed from 3.8
  const [futureCgpa, setFutureCgpa] = useState(null);
  const [insight, setInsight] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [remainingCredits, setRemainingCredits] = useState('42'); // NEW
  const [maxPossibleCgpa, setMaxPossibleCgpa] = useState(null); // NEW
  const [showMaxResult, setShowMaxResult] = useState(false); // NEW

  // Calculate new CGPA
  const calculateNewCGPA = (cgpa, credits, newCred, sgpa) => {
    const currentPoints = cgpa * credits;
    const newPoints = sgpa * newCred;
    const totalPoints = currentPoints + newPoints;
    const totalCredits = credits + newCred;
    return totalPoints / totalCredits;
  };
  // Calculate maximum possible CGPA (assuming all A+ from now)
const calculateMaxPossibleCGPA = (currentCGPA, currentCredits, remainingCredits) => {
  const perfectSGPA = 10.0; // O grade (Outstanding) in 10-point scale
  const currentPoints = currentCGPA * currentCredits;
  const futurePoints = perfectSGPA * remainingCredits;
  const totalPoints = currentPoints + futurePoints;
  const totalCredits = currentCredits + remainingCredits;
  return totalPoints / totalCredits;
};

  // Handle calculation
  const handleCalculate = () => {
    // Convert to numbers
    const cgpa = parseFloat(currentCgpa);
    const credits = parseFloat(currentCredits);
    const newCred = parseFloat(newCredits);
    const sgpa = parseFloat(expectedSgpa);

    // Validation
    if (isNaN(cgpa) || isNaN(credits) || isNaN(newCred) || isNaN(sgpa)) {
      alert('Please fill all fields with valid numbers');
      return;
    }

    if (cgpa < 0 || cgpa > 10) {
  alert('CGPA should be between 0 and 10');
  return;
}

if (sgpa < 0 || sgpa > 10) {
  alert('SGPA should be between 0 and 10');
  return;
}

    // Calculate
    const newCGPA = calculateNewCGPA(cgpa, credits, newCred, sgpa);
    setFutureCgpa(newCGPA.toFixed(3));

    // Generate insight message
    const difference = newCGPA - cgpa;
    if (difference > 0) {
      setInsight(`📈 Improvement of +${difference.toFixed(3)}! Keep going!`);
    } else if (difference < 0) {
      setInsight(`⚠️ Drop of ${difference.toFixed(3)}. Need to work harder!`);
    } else {
      setInsight(`➡️ Your CGPA stays the same.`);
    }

    setShowResult(true);
  };

  // Handle maximum possible calculation
const handleMaxCalculate = () => {
  const cgpa = parseFloat(currentCgpa);
  const credits = parseFloat(currentCredits);
  const remaining = parseFloat(remainingCredits);
  
  // Validation
  if (isNaN(cgpa) || isNaN(credits) || isNaN(remaining)) {
    alert('Please fill current CGPA, current credits, and remaining credits');
    return;
  }
  
  if (cgpa < 0 || cgpa > 10) {
  alert('CGPA should be between 0 and 10');
  return;
}
  if (remaining < 0) {
    alert('Remaining credits cannot be negative');
    return;
  }
  
  // Calculate max possible
  const maxCGPA = calculateMaxPossibleCGPA(cgpa, credits, remaining);
  setMaxPossibleCgpa(maxCGPA.toFixed(3));
  setShowMaxResult(true);
  
  // Scroll to result
  setTimeout(() => {
    document.getElementById('max-result-card')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  }, 100);
};

  // Handle grade selection
  const handleGradeSelect = (gradeValue) => {
    setExpectedSgpa(gradeValue);
    // Auto-calculate after a tiny delay
    setTimeout(() => {
      handleCalculate();
    }, 100);
  };

  // Reset form
const handleReset = () => {
  setCurrentCgpa('7.2');  // Changed from 3.2
  setCurrentCredits('60');
  setNewCredits('18');
  setExpectedSgpa('8.5');  // Changed from 3.8
  setShowResult(false);
  setShowMaxResult(false);  // Also hide max result
  setRemainingCredits('42'); // Reset remaining credits
};

  return (
    <div className="container">
      <h1>📊 CGPA Future Planner</h1>
      <p className="subtitle">
        Know your MAXIMUM possible CGPA before it's too late
      </p>

      {/* Current Situation Card */}
      <div className="card">
        <h2>1. Your Current Situation</h2>
        <label>Current CGPA:</label>
        <input
          type="number"
          step="0.01"
          value={currentCgpa}
          onChange={(e) => setCurrentCgpa(e.target.value)}
          placeholder="e.g., 3.2"
        />

        <label>Total Credits Completed So Far:</label>
        <input
          type="number"
          step="1"
          value={currentCredits}
          onChange={(e) => setCurrentCredits(e.target.value)}
          placeholder="e.g., 60"
        />
      </div>

      {/* Next Semester Card */}
      <div className="card">
        <h2>2. Next Semester Plan</h2>
        <label>Credits you will take next semester:</label>
        <input
          type="number"
          step="1"
          value={newCredits}
          onChange={(e) => setNewCredits(e.target.value)}
          placeholder="e.g., 18"
        />

        <label>Expected SGPA for next semester:</label>
        <input
          type="number"
          step="0.01"
          value={expectedSgpa}
          onChange={(e) => setExpectedSgpa(e.target.value)}
          placeholder="e.g., 3.8"
        />

        <button onClick={handleCalculate}>📈 Calculate New CGPA</button>
        <button onClick={handleReset} className="reset-btn">
          🔄 Reset
        </button>
      </div>
{/* Maximum Possible CGPA Card - NEW */}
<div className="card max-card">
  <h2>🎯 What's the BEST I Can Achieve?</h2>
  <label>Total Credits Remaining in Your Degree:</label>
  <input
    type="number"
    step="1"
    value={remainingCredits}
    onChange={(e) => setRemainingCredits(e.target.value)}
    placeholder="e.g., 42"
  />
  <small className="hint">
  💡 Tip: Most Indian engineering degrees are 160-200 total credits (8 semesters × 20-25 credits).
  If you've done {currentCredits}, you have approximately {160 - parseFloat(currentCredits || 0)} left.
  <br/>
  <strong>Example:</strong> VTU: 180 credits | Anna University: 160 credits | Mumbai University: 170 credits
</small>
  <button onClick={handleMaxCalculate} className="max-btn">
    🔥 Calculate My Absolute Maximum CGPA
  </button>
</div>

{/* Max Result Card */}
{showMaxResult && (
  <div className="card result-card max-result-card" id="max-result-card">
    <h2>⚠️ Your ABSOLUTE Maximum CGPA</h2>
    <div className="result-box">
     <p>If you get <strong>ALL O Grade (10.0)</strong> in every remaining course:</p>
      <div className="big-number">{maxPossibleCgpa}</div>
      <div className="insight" id="max-insight">
        {(() => {
  const current = parseFloat(currentCgpa);
  const max = parseFloat(maxPossibleCgpa);
  const improvement = max - current;
  
  // Changed thresholds for 10-point scale
  if (improvement < 0.8) {  // Was 0.3
    return `⚠️ CRITICAL: Even with perfect grades, you can only improve by ${improvement.toFixed(3)} points. Your early semesters have locked in your CGPA!`;
  } else if (improvement < 1.5) {  // Was 0.7
    return `📊 You can improve by ${improvement.toFixed(3)} points with perfect grades. Still possible to reach a good CGPA!`;
  } else {
    return `🎯 You can improve by ${improvement.toFixed(3)} points! Your early semesters haven't locked you in yet - START NOW!`;
  }
})()}
      </div>
      <div className="warning-box">
        <strong>🚨 Why this matters:</strong> After {currentCredits} credits, even perfect A+ in {remainingCredits} remaining credits 
        can only raise your CGPA from {parseFloat(currentCgpa).toFixed(2)} to {maxPossibleCgpa}.
      </div>
    </div>
  </div>
)}
      {/* Result Card */}
      {showResult && (
        <div className="card result-card">
          <h2>📌 Your Future CGPA</h2>
          <div className="result-box">
            <p>After next semester, your CGPA will be:</p>
            <div className="big-number">{futureCgpa}</div>
            <div className="insight">{insight}</div>
          </div>
        </div>
      )}

      {/* Grade Selector Card */}
      <div className="card">
        <h2>3. Try Different Grades (SGPA to Letter Grade)</h2>
        <label>Select your expected grade:</label>
        <select onChange={(e) => handleGradeSelect(e.target.value)} value={expectedSgpa}>
  <option value="10">O (Outstanding) - 10.0</option>
  <option value="9.5">A+ (Excellent) - 9.5</option>
  <option value="9.0">A (Very Good) - 9.0</option>
  <option value="8.5">B+ (Good) - 8.5</option>
  <option value="8.0">B (Above Average) - 8.0</option>
  <option value="7.5">C+ (Average) - 7.5</option>
  <option value="7.0">C (Satisfactory) - 7.0</option>
  <option value="6.5">D+ (Pass) - 6.5</option>
  <option value="6.0">D (Just Pass) - 6.0</option>
</select>
        <small className="hint">
          💡 Tip: The SGPA field above will auto-update when you select a grade
        </small>
      </div>

     <div className="note">
  <h3>📖 How CGPA Works (10-Point Scale - VERY IMPORTANT)</h3>
  <p>
    Your CGPA is a <strong>weighted average</strong>. The more credits you complete, 
    the harder it is to change your CGPA.
  </p>
  <div className="example-box">
    <strong>🔴 Real Example (10-point scale):</strong><br/>
    Student A: 90 credits done with 7.5 CGPA → Total points: 675<br/>
    Remaining: 30 credits (can get max 300 points with 10.0)<br/>
    Final max: (675 + 300) / 120 = <strong>8.125 max</strong><br/>
    <span className="highlight">Even with ALL O grades (10.0), they can't reach 8.5!</span>
  </div>
  <div className="example-box">
    <strong>🟢 Good Example (Early student):</strong><br/>
    Student B: 30 credits done with 6.0 CGPA → Total points: 180<br/>
    Remaining: 90 credits (can get max 900 points)<br/>
    Final max: (180 + 900) / 120 = <strong>9.0 max</strong><br/>
    <span className="highlight">They can still reach a great CGPA by working hard!</span>
  </div>
  <p className="warning">
    ⚠️ <strong>THE TRUTH (10-point scale):</strong> Your first 2 years determine 70% of your final CGPA. 
    A 6.0 in first year is harder to fix than you think!
  </p>
  <div className="grade-chart">
    <strong>📊 CGPA Classification (Typical Indian University):</strong><br/>
    8.5+ → First Class with Distinction 🔥<br/>
    7.5 - 8.49 → First Class ✅<br/>
    6.0 - 7.49 → Second Class ⚠️<br/>
    Below 6.0 → Just Pass / Needs Improvement 🔴
  </div>
</div>
    </div>
  );
}

export default App;