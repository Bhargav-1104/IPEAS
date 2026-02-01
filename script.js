function saveInput() {
  event.preventDefault();

  //   const data = {
  //     date: document.getElementById("date").value,
  //     intention: document.getElementById("intention").value,
  //     effort: document.getElementById("effort").value,
  //     time: document.getElementById("time").value,
  //     outcome: document.getElementById("outcome").value,
  //     reason: document.getElementById("reason").value,
  //   };

  const date = document.getElementById("date").value;
  const intention = document.getElementById("intention").value;
  const effort = document.getElementById("effort").value;
  const time = document.getElementById("time").value;
  const outcome = document.getElementById("outcome").value;
  const reason = document.getElementById("reason").value;

  localStorage.setItem("saveDate", date);
  localStorage.setItem("saveIntention", intention);
  localStorage.setItem("saveEffort", effort);
  localStorage.setItem("saveTime", time);
  localStorage.setItem("saveOutcome", outcome);
  localStorage.setItem("saveReason", reason);
}
// function
