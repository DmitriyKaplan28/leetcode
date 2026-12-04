/**
 * Definition for Employee.
 * function Employee(id, importance, subordinates) {
 *     this.id = id;
 *     this.importance = importance;
 *     this.subordinates = subordinates;
 * }
 */

/**
 * @param {Employee[]} employees
 * @param {number} id
 * @return {number}
 */
var GetImportance = function(employees, id) {
    const map = new Map();

    for (const employee of employees) {
        map.set(employee.id, employee);
    }

    const dfs = (id) => {
        const employee = map.get(id);
        let total = employee.importance;

        for (const subordinateId of employee.subordinates) {
            total += dfs(subordinateId);
        }

        return total;
    };

    return dfs(id);
};
