// Initialize Zoho Creator Widget
window.onload = async function() {
    await ZOHO.embeddedApp.on("PageLoad", function(data) {
      loadEmployeeData();
    });
  
    ZOHO.embeddedApp.init();
  
    document.getElementById("searchInput").addEventListener("input", filterEmployees);
    document.getElementById("deptFilter").addEventListener("change", filterEmployees);
    document.getElementById("newRequestBtn").addEventListener("click", openLeaveRequestForm);
  };
  
  let employees = [];
  
  // Fetch employee + leave data via Deluge function
  async function loadEmployeeData() {
    try {
      const resp = await ZOHO.CREATOR.API.executeFunction({
        appName: "employee-leave-app",
        reportName: "All_Employees",
        functionName: "getLeaveDashboardData"
      });
  
      employees = resp.data;
      populateDepartments();
      renderTable(employees);
    } catch (err) {
      console.error("Error fetching data:", err);
    }
  }
  
  function populateDepartments() {
    const uniqueDepts = [...new Set(employees.map(e => e.Department))];
    const deptFilter = document.getElementById("deptFilter");
    uniqueDepts.forEach(dept => {
      const option = document.createElement("option");
      option.value = dept;
      option.textContent = dept;
      deptFilter.appendChild(option);
    });
  }
  
  function renderTable(list) {
    const tbody = document.getElementById("employeeList");
    tbody.innerHTML = "";
  
    list.forEach(emp => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${emp.Name}</td>
        <td>${emp.Department}</td>
        <td>${emp.Leave_Balance}</td>
        <td>${emp.Leaves_This_Month}</td>
      `;
      tbody.appendChild(row);
    });
  }
  
  function filterEmployees() {
    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const dept = document.getElementById("deptFilter").value;
  
    const filtered = employees.filter(emp =>
      emp.Name.toLowerCase().includes(searchText) &&
      (dept === "" || emp.Department === dept)
    );
  
    renderTable(filtered);
  }
  
  function openLeaveRequestForm() {
    ZOHO.CREATOR.UTIL.openForm({
      appName: "employee-leave-app",
      formLinkName: "Leave_Request"
    });
  }
  