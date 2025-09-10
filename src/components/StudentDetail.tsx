import { Button } from "antd";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function StudentDetail() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [name, setName] = useState(searchParams.get("studentName") || "");
  const [getName, setGetName] = useState("");

  return (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSearchParams({ studentName: name });
          setGetName(name); 
        }}
      >
        <input
          type="text"
          value={name}
          placeholder="Nhập từ khóa tìm kiếm"
          className="mr-4"
          onChange={(e) => {
            setName(e.target.value);
          }}
        />
        <Button type="primary" htmlType="submit">
          Tìm kiếm
        </Button>
      </form>
      <p>{getName}</p>
    </>
  );
}
