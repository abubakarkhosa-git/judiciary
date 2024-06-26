#include <iostream>
#include <string>
using namespace std;

class Employee {
public:
    int employeeID;
    string name;

    Employee(int id, string n) : employeeID(id), name(n) {}
};

class Node {
public:
    Employee* employee;
    Node* left;
    Node* right;

    Node(Employee* emp) : employee(emp), left(NULL), right(NULL) {}
};

class BST {
private:
    Node* root;

    Node* insertEmployeeHelper(Node* node, Employee* emp) {
        if (node == NULL) {
            return new Node(emp);
        }
        if (emp->employeeID < node->employee->employeeID) {
            node->left = insertEmployeeHelper(node->left, emp);
        } else if (emp->employeeID > node->employee->employeeID) {
            node->right = insertEmployeeHelper(node->right, emp);
        }
        return node;
    }

    Node* removeEmployeeNode(Node* node, int empID) {
        if (node == NULL) return node;
        if (empID < node->employee->employeeID) {
            node->left = removeEmployeeNode(node->left, empID);
        } else if (empID > node->employee->employeeID) {
            node->right = removeEmployeeNode(node->right, empID);
        } else {
            if (node->left == NULL) {
                Node* temp = node->right;
                delete node;
                return temp;
            } else if (node->right == NULL) {
                Node* temp = node->left;
                delete node;
                return temp;
            }
            Node* temp = findMin(node->right);
            node->employee = temp->employee;
            node->right = removeEmployeeNode(node->right, temp->employee->employeeID);
        }
        return node;
    }

    Node* findMin(Node* node) {
        while (node->left != NULL) node = node->left;
        return node;
    }

    void printBSTInOrder(Node* node) {
        if (node == NULL) return;
        printBSTInOrder(node->left);
        cout << "Employee ID: " << node->employee->employeeID << ", Name: " << node->employee->name << endl;
        printBSTInOrder(node->right);
    }

    Node* searchEmployee(Node* node, int empID) {
        if (node == NULL || node->employee->employeeID == empID) return node;
        if (empID < node->employee->employeeID) return searchEmployee(node->left, empID);
        return searchEmployee(node->right, empID);
    }

public:
    BST() : root(NULL) {}

    void insertEmployee(int empID, string name) {
        Employee* emp = new Employee(empID, name);
        root = insertEmployeeHelper(root, emp);
    }

    void removeEmployee(int empID) {
        root = removeEmployeeNode(root, empID);
    }

    void printBST() {
        printBSTInOrder(root);
    }

    bool searchEmployee(int empID) {
        return searchEmployee(root, empID) != NULL;
    }
};

int main() {
    BST bst;

    cout << "VUID: bc240204929" << endl;

    // Add Employees
    bst.insertEmployee(1001, "ABU BAKAR SIDDIQUE");
    bst.insertEmployee(1002, "AWAIS  LATIF");
    bst.insertEmployee(1003, "SHOIAB LATIF");
    bst.insertEmployee(1004, "KASHIF LATIF");

    // Print all Employees
    cout << "All Employees:" << endl;
    bst.printBST();

    // Remove an Employee
    bst.removeEmployee(1003);

    // Print all Employees after removal
    cout << "All Employees after removal:" << endl;
    bst.printBST();

    return 0;
}

