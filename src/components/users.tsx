
import { useEffect } from "react";
import { fetchusers } from "../redux/thunks/user.thunk";
import { clearUsers } from "../redux/slices/user.slice";
import { selecteAllusers,selectUsersLoading,selectUsersError} from "../redux/selectors/users.selectors";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../redux/store";

export default function Users() {
  const dispatch = useDispatch<AppDispatch>();
  const users = useSelector(selecteAllusers);
  const loading = useSelector(selectUsersLoading);
  const error = useSelector(selectUsersError);

  useEffect(() => {
    dispatch(fetchusers());
  }, [dispatch]);

  return (
    <>
      <div>Users component</div>

      <div className="mt-2">
        <button
          className="border px-2 py-1"
          onClick={() => dispatch(fetchusers())}
        >
          Refresh users
        </button>

        <button
          className="border px-2 py-1 ml-2"
          onClick={() => dispatch(clearUsers())}
        >
          Clear data
        </button>
      </div>

      {loading && <p>Loading…</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <ul className="mt-2">
        {users.map((u) => (
          <li key={u.id}>
            <strong>{u.name}</strong> — {u.email} — {u.company?.name}
          </li>
        ))}
      </ul>
    </>
  );
}
``
