import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=30`
    );
    setUserData(response.data);
    console.log(response.data);
  };
  useEffect(
    function () {
      getData();
    },
    [index]
  );
  let printUserData = "No user available";

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <div className="h-40 w-44 bg-white rounded-xl">
              <img
                src={elem.download_url}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <h2>{elem.author}</h2>
          </a>
        </div>
      );
    });
  }

  return (
    <div className="bg-black overflow-auto h-screen p-4 text-white font-bold overflow-y-scroll">
      {/* <button
        className="bg-green-600 px-5 py-2 mb-3 active:scale-95 rounded"
        onClick={getData}
      >
        Get Data
      </button> */}

      <div className="flex justify-center flex-wrap gap-4">{printUserData}</div>

      <div className="flex justify-center items-center p-4 gap-6">
        <button
          style={{ opacity: index == 1 ? 0.6 : 1 }}
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2"
          onClick={() => {
            if (index > 1) setIndex(index - 1);
          }}
        >
          Prev
        </button>
        <h4>Page {index}</h4>
        <button
          className="bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2"
          onClick={() => {
            setIndex(index + 1);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
