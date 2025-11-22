const pool = require("../config/db");

exports.getAllEmployees = () => {
  return pool.query("select * from employees");
};

exports.getById = (id) => {
  return pool.execute("select * from employees where eid =?", [id]);
};

exports.addEmployee = (uname, uemail, upass) => {
  return pool.execute(
    "insert into employees(ename,email,epass) values (?,?,?)",
    [uname, uemail, upass]
  );
};

exports.removeEmp = (id) => {
  return pool.execute("delete from employees where eid =?", [id]);
};

exports.checkEmp = async (email, password) => {
  const [rows] = await pool.execute(
    "SELECT * FROM employees WHERE email = ? AND epass = ?",
    [email, password]
  );
  return rows;
};
