export const languages = [
  {
    id: 50,
    name: 'C',
    template: `#include <stdio.h>

int main() {
    printf("Hello, World!\\n");
    return 0;
}`,
    extension: 'c'
  },
  {
    id: 54,
    name: 'C++',
    template: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
    extension: 'cpp'
  },
  {
    id: 62,
    name: 'Java',
    template: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,
    extension: 'java'
  },
  {
    id: 71,
    name: 'Python',
    template: `print("Hello, World!")`,
    extension: 'py'
  },
  {
    id: 63,
    name: 'JavaScript',
    template: `console.log("Hello, World!");`,
    extension: 'js'
  }
];