// Hands-on practice for Ch 3 and Ch 4. Topics follow the CT101 syllabus sessions.
// PY: s = session, q = task, i = sample inputs, c = model solution, o = exact screen output for those inputs, n = tip.
window.PY = [
{id:'p1',s:2,q:'Ask the user for their name, then print: Welcome and the name.',i:['Ali'],c:'name = input("Name: ")\nprint("Welcome", name)',o:'Name: Ali\nWelcome Ali',n:'A name is text, so input() alone is enough.'},
{id:'p2',s:2,q:'Read two whole numbers and print their sum.',i:['4','6'],c:'a = int(input("First: "))\nb = int(input("Second: "))\ntotal = a + b\nprint("Sum =", total)',o:'First: 4\nSecond: 6\nSum = 10',n:'Without int() you would get 46, because + joins text.'},
{id:'p3',s:3,q:'Read the length and width of a rectangle and print its area.',i:['5','3'],c:'length = int(input("Length: "))\nwidth = int(input("Width: "))\narea = length * width\nprint("Area =", area)',o:'Length: 5\nWidth: 3\nArea = 15',n:'Area = length * width.'},
{id:'p4',s:3,q:'Read three marks and print the average.',i:['70','80','90'],c:'a = int(input("Mark 1: "))\nb = int(input("Mark 2: "))\nc = int(input("Mark 3: "))\naverage = (a + b + c) / 3\nprint("Average =", average)',o:'Mark 1: 70\nMark 2: 80\nMark 3: 90\nAverage = 80.0',n:'The brackets are needed: + must happen before /. The / gives a float.'},
{id:'p5',s:3,q:'Read two numbers and print the whole-number quotient and the remainder of the first divided by the second.',i:['17','5'],c:'a = int(input("First: "))\nb = int(input("Second: "))\nprint("Quotient =", a // b)\nprint("Remainder =", a % b)',o:'First: 17\nSecond: 5\nQuotient = 3\nRemainder = 2',n:'// = whole division, % = remainder.'},
{id:'p6',s:3,q:'Use eval() to read one number and print its square.',i:['2.5'],c:'x = eval(input("Number: "))\nprint("Square =", x ** 2)',o:'Number: 2.5\nSquare = 6.25',n:'eval() accepts both whole and decimal numbers.'},
{id:'p7',s:3,q:'Make a list of three fruits. Read a fruit name and print True if it is in the list, otherwise False.',i:['apple'],c:'fruits = ["apple", "banana", "orange"]\nitem = input("Fruit: ")\nprint(item in fruits)',o:'Fruit: apple\nTrue',n:'in is a membership operator. Its result is True or False.'},
{id:'p8',s:4,q:'Read a number and print Even or Odd.',i:['7'],c:'n = int(input("Number: "))\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")',o:'Number: 7\nOdd',n:'Named in the syllabus. Remember == and the two colons.'},
{id:'p9',s:4,q:'Read a mark and print Pass if it is 60 or more, otherwise Fail.',i:['60'],c:'mark = int(input("Mark: "))\nif mark >= 60:\n    print("Pass")\nelse:\n    print("Fail")',o:'Mark: 60\nPass',n:'"60 or more" is >=, not >.'},
{id:'p10',s:4,q:'Read two different numbers and print the larger one.',i:['4','9'],c:'a = int(input("First: "))\nb = int(input("Second: "))\nif a > b:\n    print(a)\nelse:\n    print(b)',o:'First: 4\nSecond: 9\n9',n:''},
{id:'p11',s:4,q:'Read a number and print Positive, Negative or Zero.',i:['-3'],c:'n = int(input("Number: "))\nif n > 0:\n    print("Positive")\nelif n < 0:\n    print("Negative")\nelse:\n    print("Zero")',o:'Number: -3\nNegative',n:'Three cases = if, elif, else.'},
{id:'p12',s:4,q:'Read a mark and print the grade: 90+ is A, 80+ is B, 70+ is C, 60+ is D, below 60 is F.',i:['85'],c:'mark = int(input("Mark: "))\nif mark >= 90:\n    print("A")\nelif mark >= 80:\n    print("B")\nelif mark >= 70:\n    print("C")\nelif mark >= 60:\n    print("D")\nelse:\n    print("F")',o:'Mark: 85\nB',n:'Start from the highest grade, because only the first True branch runs.'},
{id:'p13',s:5,q:'Print the numbers from 1 to 5 using a for loop.',i:[],c:'for i in range(1, 6):\n    print(i)',o:'1\n2\n3\n4\n5',n:'range stops before the last number, so write 6.'},
{id:'p14',s:5,q:'Print the numbers from 1 to 5 using a while loop.',i:[],c:'i = 1\nwhile i <= 5:\n    print(i)\n    i = i + 1',o:'1\n2\n3\n4\n5',n:'If you forget i = i + 1, the loop never ends.'},
{id:'p15',s:5,q:'Read N and print the sum of the numbers from 1 to N.',i:['5'],c:'n = int(input("N: "))\ntotal = 0\nfor i in range(1, n + 1):\n    total = total + i\nprint("Sum =", total)',o:'N: 5\nSum = 15',n:'total starts at 0 before the loop. The print is outside the loop.'},
{id:'p16',s:5,q:'Print the even numbers from 2 to 10.',i:[],c:'for i in range(2, 11, 2):\n    print(i)',o:'2\n4\n6\n8\n10',n:'The third value of range is the step.'},
{id:'p17',s:5,q:'Read a number and print its multiplication table from 1 to 5.',i:['3'],c:'n = int(input("Number: "))\nfor i in range(1, 6):\n    print(n, "x", i, "=", n * i)',o:'Number: 3\n3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15',n:''},
{id:'p18',s:5,q:'For the list 12, 5, 20, print the largest value, the smallest value, the sum and how many items there are. Use built-in functions.',i:[],c:'nums = [12, 5, 20]\nprint("Max =", max(nums))\nprint("Min =", min(nums))\nprint("Sum =", sum(nums))\nprint("Count =", len(nums))',o:'Max = 20\nMin = 5\nSum = 37\nCount = 3',n:'max, min, sum and len are built-in functions.'},
{id:'p19',s:5,q:'Write a function called add that takes two numbers and returns their sum. Call it with 3 and 4.',i:[],c:'def add(a, b):\n    return a + b\n\nprint(add(3, 4))',o:'7',n:'Defining is not enough. You must also call the function.'},
{id:'p20',s:5,q:'Write a function called check that takes a number and prints Even or Odd. Read a number and call the function.',i:['8'],c:'def check(n):\n    if n % 2 == 0:\n        print("Even")\n    else:\n        print("Odd")\n\nx = int(input("Number: "))\ncheck(x)',o:'Number: 8\nEven',n:'The if is inside the function, so its lines are indented twice.'},
];
// FC: k = shape of the answer (linear, decision, loop). Nodes: o = oval, p = parallelogram, r = rectangle.
window.FC = [
{id:'f1',q:'Read two numbers and print their sum.',k:'linear',pre:[['o','Start'],['p','Read A, B'],['r','Sum = A + B'],['p','Print Sum'],['o','End']],n:'No decision, so no diamond.'},
{id:'f2',q:'Read a rectangle\'s length and width and print the area.',k:'linear',pre:[['o','Start'],['p','Read L, W'],['r','Area = L * W'],['p','Print Area'],['o','End']],n:'Input and output use the same shape: the parallelogram.'},
{id:'f3',q:'Read a mark and print Pass (60 or more) or Fail.',k:'decision',pre:[['o','Start'],['p','Read Mark']],d:'Mark >= 60 ?',y:['p','Print "Pass"'],x:['p','Print "Fail"'],n:'"Compute the result of the students" is named in the syllabus.'},
{id:'f4',q:'Read a number and print Even or Odd.',k:'decision',pre:[['o','Start'],['p','Read N']],d:'N % 2 == 0 ?',y:['p','Print "Even"'],x:['p','Print "Odd"'],n:'Named in the syllabus. The question goes inside the diamond.'},
{id:'f5',q:'Read two numbers and print the larger one.',k:'decision',pre:[['o','Start'],['p','Read A, B']],d:'A > B ?',y:['p','Print A'],x:['p','Print B'],n:'Label both arrows: Yes and No.'},
{id:'f6',q:'Print the numbers from 1 to 5.',k:'loop',pre:[['o','Start'],['r','i = 1']],d:'i <= 5 ?',y:[['p','Print i'],['r','i = i + 1']],x:[['o','End']],n:'The arrow goes from i = i + 1 back to the diamond.'},
{id:'f7',q:'Read N and print the sum of the numbers from 1 to N.',k:'loop',pre:[['o','Start'],['p','Read N'],['r','Sum = 0, i = 1']],d:'i <= N ?',y:[['r','Sum = Sum + i'],['r','i = i + 1']],x:[['p','Print Sum'],['o','End']],n:'Print the sum after the loop, on the No side.'},
];
// PP: each set starts from any presentation with at least 4 slides. t = [task, where to find it].
window.PP = [
{id:'s1',q:'Set 1 · Slides and text',t:[
['Add a new slide after slide 1 with the "Two Content" layout','Click slide 1 › Home › Slides › New Slide (arrow) › Two Content'],
['Change the layout of slide 3 to "Title Only"','Select slide 3 › Home › Slides › Layout'],
['Make the title on slide 1 bold and set its character spacing to Loose','Select the text › Home › Font › Bold, Character Spacing'],
['Duplicate slide 2','Select it › Ctrl+D'],
['Move the last slide to position 2','Drag its thumbnail'],
['Hide slide 3','Right-click the thumbnail › Hide Slide'],
['Save the file as a PDF','File › Save As (F12) › Save as type: PDF']]},
{id:'s2',q:'Set 2 · Insert and design',t:[
['Insert a picture from Stock Images on slide 2','Insert › Images › Pictures › Stock Images'],
['Insert a rectangle and an oval, then align them to the top','Insert › Illustrations › Shapes. Select both (Shift+click) › Shape Format › Arrange › Align › Align Top'],
['Convert a bulleted list into SmartArt','Click the list › Home › Paragraph › Convert to SmartArt'],
['Add a Slide Zoom on slide 1 that links to slide 3','Insert › Links › Zoom › Slide Zoom'],
['Insert a video and trim it','Insert › Media › Video. Select it › Playback › Editing › Trim Video'],
['Apply a theme, then change its variant','Design › Themes, then Design › Variants'],
['Give slide 2 a picture background with 50% transparency','Design › Customize › Format Background › Picture or texture fill › Transparency'],
['Hide the background graphics on slide 3','Design › Customize › Format Background › Hide background graphics']]},
{id:'s3',q:'Set 3 · Transitions and animations',t:[
['Apply the Push transition to slide 2, coming From Left','Transitions › Push, then Effect Options › From Left'],
['Set the transition duration to 2 seconds and apply it to all slides','Transitions › Timing › Duration 02.00 › Apply To All'],
['Make slide 1 advance automatically after 5 seconds','Transitions › Timing › Advance Slide › After 00:05.00'],
['Give the title a Fly In entrance animation','Select the title › Animations › Fly In'],
['Add a second animation, Spin, to the same title','Animations › Advanced Animation › Add Animation › Spin'],
['Make the second animation start After Previous with a 1 second delay','Animations › Timing › Start: After Previous, Delay 01.00'],
['Add a motion path to a shape','Select it › Animations › Add Animation › Motion Paths › Lines'],
['Open the Animation Pane and move the last animation earlier','Animations › Animation Pane › Timing › Move Earlier']]},
{id:'s4',q:'Set 4 · Slide show and views',t:[
['Create a custom slide show with slides 1 and 3 and name it Short','Slide Show › Start Slide Show › Custom Slide Show › Custom Shows › New'],
['Set the show to loop at a kiosk','Slide Show › Set Up › Set Up Slide Show › Browsed at a kiosk'],
['Start the show from the current slide, draw with the pen, then end it','Shift+F5, Ctrl+P, Esc'],
['Switch to Slide Sorter view, then to Notes Page','View › Presentation Views'],
['Put a shape on every slide at once with the Slide Master','View › Master Views › Slide Master › top (largest) slide › Insert › Shapes › Close Master View'],
['Set handouts to 3 slides per page','View › Master Views › Handout Master › Slides Per Page'],
['Open the print settings and choose handouts','File › Print (Ctrl+P) › Full Page Slides › Handouts']]},
];
