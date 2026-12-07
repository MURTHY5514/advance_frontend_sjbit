let url = "https://jsonplaceholder.typicode.com/posts";

//fetch api
const getWithFetch = async () => {
  const res = await fetch(url);
  if (!res.ok) {
    console.error("Failed to fetch the response");
    return;
  }
  //convert to json manually (javascript object notation)
  const response = await res.json();
  console.log(response);
};
getWithFetch();
