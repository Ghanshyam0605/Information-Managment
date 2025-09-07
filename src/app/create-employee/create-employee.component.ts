import { Component } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-employee',
  templateUrl: './create-employee.component.html',
  styleUrls: ['./create-employee.component.css']
})
export class CreateEmployeeComponent {

employee:Employee=new Employee();

constructor(private employeeservise:EmployeeService,private route:Router){}

onSubmit(){
  this.insertEmployee();
  console.log(this.employee);
}

insertEmployee(){
  this.employeeservise.createEmployee(this.employee).subscribe(data=>{
    this.goToEmployeeList();
    console.log(data);
  })
}

goToEmployeeList(){
  this.route.navigate(["/employees"]);
}

}
