// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract YourContract {
    struct Task {
        uint256 id;
        string text;
        bool isDone;
        address owner;
    }

    Task[] private tasks;

    event TaskAdded(uint256 id, address owner, string text);
    event TaskStatusChanged(uint256 id, bool isDone);

    function addTask(string calldata _text) external {
        require(bytes(_text).length > 0, "Task text cannot be empty");

        uint256 taskId = tasks.length;
        tasks.push(Task({
            id: taskId,
            text: _text,
            isDone: false,
            owner: msg.sender
        }));

        emit TaskAdded(taskId, msg.sender, _text);
    }

    function toggleTask(uint256 _id) external {
        require(_id < tasks.length, "Task does not exist");
        require(tasks[_id].owner == msg.sender, "Only owner can modify task");

        tasks[_id].isDone = !tasks[_id].isDone;
        emit TaskStatusChanged(_id, tasks[_id].isDone);
    }

    function getTasksCount() external view returns (uint256) {
        return tasks.length;
    }

    function getTask(uint256 _id)
        external
        view
        returns (string memory text, bool isDone, address owner)
    {
        require(_id < tasks.length, "Task does not exist");
        Task memory task = tasks[_id];
        return (task.text, task.isDone, task.owner);
    }
}

