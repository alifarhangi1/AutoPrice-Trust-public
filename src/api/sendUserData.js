export const sendUserData = async (data) => {
  const response = await fetch("https://autoprice-trust.onrender.com/submit/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  // console.log("Response status:", response.status);

  const text = await response.text(); // Catch HTML/text response
  // console.log("Raw response body:", text);

  let result = null;
  try {
    result = JSON.parse(text);
  } catch (err) {
    console.error("❌ Could not parse response as JSON:", err);
  }

  return result;
};
