(() => {
  const examples = {
    learn: ['Learn with a simple example.','Imagine a pizza cut into four equal slices. One slice is one quarter. If you take two, that’s two quarters, or half the pizza. Want to try a question together?','Learning example · no personal data'],
    code: ['Work through the bug together.','That error suggests the value may be missing before the loop starts. Can you share the error message and the few lines around the loop? Leave out any passwords or keys.','Coding example · no file or code executed'],
    low: ['Make room for a conversation.','I’m sorry today feels lonely. Would you like to talk about it, or would it help to think of someone you’d feel comfortable checking in with?','Companionship example · no message sent'],
    weather: ['Check conditions before you go.','In this example, a wind advisory covers West London from 3 to 7 pm. If you’d planned to be outside, you could check the official forecast before leaving. This isn’t a live advisory.','Weather · fictional advisory · West London'],
    next: ['Find your next visit.','In the sample calendar, your next appointment is on Thursday 14 January at 10:30 am. It’s marked as a phone appointment.','Appointments · confirmed visit'],
    book: ['Prepare a request.','I can help you prepare a request for Tuesday morning. Review the date, the clinic and the reason before sending it. Nothing has been sent or booked in this example.','Appointment request · sample draft only'],
    read: ['Read what the report says.','I found the sample lab report dated 3 November. I can list the results and explain the report’s terms. Your clinician can explain what they mean for your care.','Documents · sample lab report · 3 November'],
    save: ['Put the report where you can find it.','This looks like a lab report. Lab Results would be the suggested folder. In the intended flow, you would confirm before saving. No file has been saved here.','Documents · sample folder suggestion'],
    history: ['Put the year in order.','The sample record shows a visit in February, a follow-up in June and a lab report in November. That is a timeline of what was recorded, not an assessment of whether treatment worked.','Medical Journey · sample timeline'],
    compare: ['Compare the same result over time.','The sample reports list total cholesterol of 5.2 mmol/L in November 2025 and 4.8 mmol/L in November 2026. The recorded value is lower by 0.4 mmol/L. These example numbers do not tell you what treatment you need.','Two sample lab reports · same measurement and unit'],
    medicine: ['Find the latest entry, without guessing.','The sample log contains a medicine entry at 8:10 am today. I can show you that entry, but the log cannot confirm what you took if it wasn’t recorded.','Medication log · sample entry'],
    test: ['Look for the plan your clinician recorded.','I couldn’t find a date for a repeat blood test in this sample care plan. Your care team can confirm when you should have it.','Care plan · no repeat date recorded']
  };
  const buttons=[...document.querySelectorAll('.prompt')];
  for (const button of buttons) button.addEventListener('click', () => {
    const selected=examples[button.dataset.example]; if (!selected) return;
    for(const other of buttons) other.setAttribute('aria-pressed',String(other===button));
    ['answer-title','answer-copy','answer-source'].forEach((id,i)=>document.getElementById(id).textContent=selected[i]);
  });
})();
