window.addEventListener("message", function (event) {

    const data = event.data;

    // ignore any message that isnot ours
    if (!data || data.type !== "cv-data") return;

    // go through each field we were sent 
    for (const key in data.fields) {
        const el =document.getElementById("out-" + key);

        //only replace the text iff the box exist and something was typed
        if (el && data.fields[key]) {
            el.textContent = data.fields[key];
        }
    }
});

// if this page is inside another PAGES frame , mark it
if (window.self !== window.top) {
    document.body.classList.add("embedded");
}

// remember the sample jobs, so we can bring them back if the user has none
const jobBox = document.getElementById("out-jobs");
const sampleJobs = jobsBox ? jobsBox.innerHTML : "";

// jobs: build one entry per job from this pages own tempelate
const template = document.getElementById("job-template");

if (jobsBox && template) {
    if (data.jobsBox && data.jobsBox.length > 0) {
        jobsBox.innerHTML = ""; // clear out the sample jobs

        data.jobsBox.forEach(function (job) {
            const copy = template.content.cloneNode(true);
            copy.querySelector(".job-role").textContent = job.role;
            copy.querySelector(".job-dates").textContent = job.dates;
            copy.querySelector(".job-desc").textContent = job.desc;
            jobsBox.appendChild(copy);
        });
    } else {
        // if no jobs were sent, put the sample jobs back
        jobsBox.innerHTML = sampleJobs;
    }
}
