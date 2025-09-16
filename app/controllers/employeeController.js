const EmployeeController = {
    index: (req, res) => {
        res.status(200);
        res.json({
          access: true,
          msg: 'read művelet újra'
        });
    },
    store: (req, res) => {
        res.status(201);
        res.json({
          msg: 'create művelet újra'
        });
    },
    update: (req, res) => {
        res.json({msg: 'update művelet'});
    },
    destroy: (req, res) => {
        res.json({msg: 'delete művelet'});
    }
}

export default EmployeeController

