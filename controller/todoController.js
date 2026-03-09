import TODO from "../model/todoModel.js"; 

const createTodo = async (req, res) => {
    try {
        const {
            todo,
            description,
        } = req.body;


        const newTodo = new TODO({
            todo,
            description,
            status:"Pending"
        });

        const savedtodo = await newTodo.save();

        res.status(201).json({
            success: true,
            message: "ToDo created successfully",
            data: savedtodo
        });

    } catch (error) {
        console.error("Create product Error:", error);
        res.status(500).json({
            success: false,
            message: "Internal server error",
            error:error
        });
    }
};


// get all todos
const getTodos = async (req, res) => {
  try {

    const page = parseInt(req.query.page) || 1; 
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;

    const totalTodos = await TODO.countDocuments();

    const todos = await TODO.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.status(200).json({
      success: true,
      data: todos,
      currentPage: page,
      totalPages: Math.ceil(totalTodos / limit),
      totalTodos: totalTodos
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: "Failed to fetch todo"
    });

  }
};

const updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { todo, description,status} = req.body;

    const updatedTodo = await TODO.findByIdAndUpdate(
      id,
      {
        todo,
        description,
        status
      },
      { new: true, runValidators: true }
    );

    if (!updatedTodo) {
      return res.status(404).json({
        success: false,
        message: "todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: updatedTodo,
    });
  } catch (error) {
    console.error("Update todo error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

// delete Todo
const deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTodo = await TODO.findByIdAndDelete(id);

    if (!deletedTodo) {
      return res.status(404).json({
        success: false,
        message: "ToDo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "ToDo deleted successfully",
    });
  } catch (error) {
    console.error("Delete todo error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export { createTodo, getTodos, updateTodo, deleteTodo };
