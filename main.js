document.addEventListener("DOMContentLoaded", () => {
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const section = header.closest(".accordion-section");
      const body = section.querySelector(".accordion-body");
      const caret = header.querySelector(".caret");

      if (!body) return;

      const isClosed = window.getComputedStyle(body).display === "none";

      body.style.display = isClosed ? "block" : "none";
      header.classList.toggle("collapsed", !isClosed);
      if (caret) caret.innerHTML = isClosed ? "&#9650;" : "&#9660;";
    });
  });

  const dropzones = document.querySelectorAll(".dropzone");

  dropzones.forEach((dropzone) => {
    const fileInput = document.createElement("input");
    fileInput.type = "file";
    fileInput.style.display = "none";
    dropzone.parentElement.appendChild(fileInput);

    dropzone.addEventListener("click", () => {
      fileInput.click();
    });

    fileInput.addEventListener("change", (e) => {
      handleFiles(dropzone, e.target.files);
    });

    dropzone.addEventListener("dragover", (e) => {
      e.preventDefault();
      dropzone.style.backgroundColor = "#e0e7ff";
      dropzone.style.borderColor = "#6366f1";
    });

    dropzone.addEventListener("dragleave", (e) => {
      if (dropzone.contains(e.relatedTarget)) return;
      dropzone.style.backgroundColor = "";
      dropzone.style.borderColor = "";
    });

    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.style.backgroundColor = "";
      dropzone.style.borderColor = "";

      handleFiles(dropzone, e.dataTransfer.files);
    });
  });

  function handleFiles(dropzone, files) {
    if (files.length === 0) return;

    const fileName = files[0].name;

    dropzone.dataset.fileName = fileName;
    dropzone.innerHTML = `<strong>Selected:</strong>&nbsp;${fileName}`;
    dropzone.style.color = "#111827";
    dropzone.style.borderColor = "";
    dropzone.style.backgroundColor = "";
  }

  const saveBtn = document.querySelector(".btn-save");

  saveBtn.addEventListener("click", () => {
    let isValid = true;
    let firstInvalidField = null;

    const requiredLabels = document.querySelectorAll(
      ".form-group label .required"
    );

    requiredLabels.forEach((reqSpan) => {
      const formGroup = reqSpan.closest(".form-group");
      const dropzone = formGroup.querySelector(".dropzone");

      if (dropzone) {
        if (!dropzone.dataset.fileName) {
          isValid = false;
          dropzone.style.borderColor = "#ef4444";
          dropzone.style.backgroundColor = "#fef2f2";
          if (!firstInvalidField) firstInvalidField = dropzone;
        } else {
          dropzone.style.borderColor = "";
          dropzone.style.backgroundColor = "";
        }
        return;
      }

      const input = formGroup.querySelector(
        'input:not([type="file"]), select, textarea'
      );
      if (!input) return;

      const value = input.value.trim();
      const isSelectEmpty =
        input.tagName === "SELECT" && value === "Please Select";

      if (isSelectEmpty || value === "") {
        isValid = false;
        input.style.borderColor = "#ef4444";
        input.style.backgroundColor = "#fef2f2";
        if (!firstInvalidField) firstInvalidField = input;
      } else {
        input.style.borderColor = "";
        input.style.backgroundColor = "";
      }
    });

    if (isValid) {
      alert("Employee profile saved successfully!");
      return;
    }

    alert("Please fill in all required (*) fields before saving.");
    if (!firstInvalidField) return;

    const body = firstInvalidField.closest(".accordion-body");
    if (body && window.getComputedStyle(body).display === "none") {
      body.parentElement.querySelector(".accordion-header").click();
    }

    firstInvalidField.scrollIntoView({ behavior: "smooth", block: "center" });
    firstInvalidField.focus();
  });

  const cancelBtn = document.querySelector(".btn-cancel");

  cancelBtn.addEventListener("click", () => {
    const confirmCancel = confirm(
      "Are you sure you want to cancel? Any unsaved changes will be lost."
    );
    if (!confirmCancel) return;

    document.querySelectorAll(".form-control").forEach((input) => {
      if (input.tagName === "SELECT") {
        input.selectedIndex = 0;
      } else if (!input.hasAttribute("readonly")) {
        input.value = "";
      }
      input.style.borderColor = "";
      input.style.backgroundColor = "";
    });

    document.querySelectorAll('input[type="file"]').forEach((fileInput) => {
      fileInput.value = "";
    });

    dropzones.forEach((dropzone) => {
      delete dropzone.dataset.fileName;
      dropzone.innerHTML = "Click or drag files to upload";
      dropzone.style.color = "";
      dropzone.style.borderColor = "";
      dropzone.style.backgroundColor = "";
    });
  });
});
