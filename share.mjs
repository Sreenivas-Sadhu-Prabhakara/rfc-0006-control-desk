const button = document.getElementById("share");
button.addEventListener("click", async () => {
  const text = "HOST / IMP Control Desk \u2014 Separate requests from reports in an early network discussion and turn the source into a clear troubleshooting worksheet. Try this educational RFC 6 utility: https://sreenivas-sadhu-prabhakara.github.io/rfc-0006-control-desk/";
  try { await navigator.clipboard.writeText(text); document.getElementById("share-status").textContent = "Copied. Share it wherever you choose."; }
  catch { document.getElementById("share-status").textContent = text; }
});
