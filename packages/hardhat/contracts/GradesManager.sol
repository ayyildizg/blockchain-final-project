// SPDX-License-Identifier: MIT
pragma solidity ^0.8.9;

contract GradesManager {
    address public teacher;

    mapping(address => uint8) private grades;

    event GradeSet(address indexed student, uint8 grade);

    modifier onlyTeacher() {
        require(msg.sender == teacher, "Only teacher can set grades");
        _;
    }

    constructor() {
        teacher = msg.sender;
    }

    function setGrade(address student, uint8 grade) public onlyTeacher {
        require(student != address(0), "Invalid student address");
        require(grade <= 100, "Grade must be 0-100");
        grades[student] = grade;
        emit GradeSet(student, grade);
    }

    function getGrade(address student) public view returns (uint8) {
        return grades[student];
    }

    function getMyGrade() public view returns (uint8) {
        return grades[msg.sender];
    }
}
