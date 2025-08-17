class Job {
  constructor(title, company, tags, jobType) {
    this.title = title;
    this.company = company;
    this.tags = tags;
    this.jobType = jobType;
  }
}

class JobManager {
  constructor() {
    this.jobs = [];
  }

  addJob(title, company, tags, jobType) {
    const newJob = new Job(title, company, tags, jobType);
    this.jobs.push(newJob);
    console.log("Job added: " + title + " at " + company);
  }

  listJobs() {
    if (this.jobs.length === 0) {
      console.log("No jobs available.");
      return;
    }
    console.log("All Jobs:");
    this.jobs.forEach(function(job, index) {
      console.log(
        (index + 1) + ". " + job.title + " at " + job.company + " [" + job.jobType + "] - Tags: " + job.tags.join(", ")
      );
    });
  }

  filterByTag(tag) {
    const filtered = this.jobs.filter(function(job) {
      return job.tags.includes(tag);
    });
    console.log("Jobs with tag \"" + tag + "\":");
    this.displayJobs(filtered);
  }

  filterByJobType(type) {
    const filtered = this.jobs.filter(function(job) {
      return job.jobType === type;
    });
    console.log("Jobs with type \"" + type + "\":");
    this.displayJobs(filtered);
  }

  displayJobs(jobList) {
    if (jobList.length === 0) {
      console.log("No matching jobs found.");
      return;
    }
    jobList.forEach(function(job, index) {
      console.log(
        (index + 1) + ". " + job.title + " at " + job.company + " [" + job.jobType + "] - Tags: " + job.tags.join(", ")
      );
    });
  }
}

const manager = new JobManager();

manager.addJob("Frontend Developer", "Google", ["remote", "react"], "Full-Time");
manager.addJob("Data Analyst Intern", "TCS", ["data", "internship"], "Internship");
manager.addJob("Backend Developer", "Infosys", ["node", "express"], "Full-Time");
manager.addJob("UX Designer", "Microsoft", ["design", "remote"], "Part-Time");

manager.listJobs();
manager.filterByTag("remote");
manager.filterByJobType("Internship");
