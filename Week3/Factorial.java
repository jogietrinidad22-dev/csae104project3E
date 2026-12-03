import java.util.Scanner;

public class Factorial {

    static int factorial(int n){
        
        if (n == 0 || n == 1) {
            return 1;
        }

        return n * factorial(n - 1);
    }

    public static void main(String[] args) {

        Scanner input = new Scanner(System.in);

        System.out.print("Enter a number: ");
        int number = input.nextInt();

        if (number < 0) {
            System.out.println("Factorial is not defined for negativenumbers.");
        } else {
            int result = factorial(number);

            System.out.println("Factorial of " + number + " is; " + result);
        }
            input.close();
      }

}