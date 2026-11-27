import { createTodo, deleteTodo, editTodo } from "@/app/actions";
import { db } from "@/utils/db";
import { Suspense } from "react";

function Home() {
  return (
    <div className="h-screen w-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 ">
        <form action={createTodo} className="flex flex-col gap-4">
          <input
            type="text"
            name="input"
            placeholder="Enter todo item"
            className="px-4 py-2 border-2 border-pink-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
          />
          <button
            type="submit"
            className="bg-pink-600 text-white py-2 rounded-lg hover:bg-pink-700 transition duration-300"
          >
            Add Todo
          </button>
        </form>

        <div className="mt-8 space-y-4">
          <Suspense fallback={<p>Loading todos...</p>}>
            <TodoItems />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

async function TodoItems() {
  const data = await db.todo.findMany({
    select: {
      input: true,
      id: true,
    },
    orderBy: {
      id: "desc",
    }
  });

  return data.map((todo) => (
    <form key={todo.id} action={editTodo}>
      <input type="hidden" name="inputId" value={todo.id} />
      <input
        type="text"
        name="input"
        defaultValue={todo.input}
        className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300"
      />
      <div className="flex space-x-2">
        <button type="submit">Save</button>
        <button
          formAction={deleteTodo}
          className="bg-red-500 text-white py-1.5 px-4 rounded-lg hover:bg-red-600 transition duration-300 ml-[.4rem]"
        >
          Delete
        </button>
      </div>
    </form>
  ));
}

export default Home;
