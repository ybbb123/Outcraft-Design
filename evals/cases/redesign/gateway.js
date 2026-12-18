let attempts = 0;

window.bookParcel = async ({ reference, destination }) => {
  await new Promise(resolve => setTimeout(resolve, 350));
  if (++attempts === 1) throw new Error("Simulated temporary failure");
  return { reference, destination, id: "P-" + (attempts - 1) };
};
