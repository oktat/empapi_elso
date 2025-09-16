import Router from 'express'
import EmployeeController from '../controllers/employeeController.js'
const router = new Router()

router.get('/employees', EmployeeController.index)
router.post("/employees", EmployeeController.store);
router.put("/employees", EmployeeController.update);
router.delete("/employees", EmployeeController.destroy);

export default router
