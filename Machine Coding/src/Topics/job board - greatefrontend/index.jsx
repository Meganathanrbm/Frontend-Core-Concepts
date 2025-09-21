import React, { useEffect, useState } from "react";
import JobCard from "./JobCard";

const JOBID_URL = "https://hacker-news.firebaseio.com/v0/jobstories.json";
const LIMIT = 6;

const fetchJobs = async (ids) => {
  try {
    const response = await Promise.all(
      ids.map(async (id) => {
        const res = await fetch(
          `https://hacker-news.firebaseio.com/v0/item/${id}.json`
        );
        return await res.json();
      })
    );
    return response;
  } catch (error) {
    console.log(error);
  }
};

const JobBoardDashboard = () => {
  const [jobIds, setJobIds] = useState(null);
  const [offSet, setOffSet] = useState(0);
  const [jobLists, setJobLists] = useState([]);
  const [loading, setLoading] = useState();

  const fetchMoreJobs = async () => {
    const ids = jobIds?.slice(offSet, offSet + LIMIT);
    setOffSet((prev) => prev + LIMIT);
    try {
      setLoading(true);
      const nextPage = await fetchJobs(ids);
      setJobLists((prev) => [...prev, ...nextPage]);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  function throtle(fn, delay) {
    let lastCall = 0;
    return function (...args) {
      const now = Date.now();
      if (now - lastCall >= delay) {
        lastCall = now;
        return fn.apply(this, args);
      }
    };
  }
  const fetchMore = throtle(fetchMoreJobs, 500);
  const handleFetchMoreJobs = () => {
    fetchMore();
  };
  console.log(jobLists);
  useEffect(() => {
    const fetchJobIds = async () => {
      try {
        setLoading(true);
        const response = await fetch(JOBID_URL);
        const data = await response.json();
        setJobIds(data);
        console.log(offSet, LIMIT);
        const initialSetOfJobs = await fetchJobs(data.slice(offSet, LIMIT));
        setJobLists([...initialSetOfJobs]);
        setOffSet((prev) => prev + LIMIT);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobIds();
  }, []);

  return (
    <section className="p-4 bg-[#F7F6EF]">
      <h2 className="font-semibold text-[#FF6602] text-2xl mb-8">
        Hacker New Jobs Board
      </h2>
      {/* Job listing container */}
      <div className="flex flex-col gap-4" role="list">
        {jobLists?.map((job) => (
          <JobCard key={job?.id} data={job} />
        ))}
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : (
        offSet <= jobIds?.length && (
          <button
            onClick={handleFetchMoreJobs}
            className="px-6 py-2 cursor-pointer rounded-sm text-white mt-4 bg-[#FF6602]"
          >
            Load more jobs
          </button>
        )
      )}
    </section>
  );
};

export default JobBoardDashboard;
