# Frontend Technical Specification

- Create a static website that serves an html resume

## Resume Format Considerations

I live in the United States, and a high school student so the contents include:

- Contact Information (name, phone number, professional email)
- Experience (volunteer work, clubs, leadership roles, part-time jobs)
- Education (high school, expected graduation date, GPA)
- Skills & Awards

I'm going to use the [Harvard Resume Template format](https://careerservices.fas.harvard.edu/resources/bullet-point-resume-template/) due to having all these aspects, and the format coming from a respected college in the United States.

### Harvard Resume Format Generation

I know how HTML very well, so I'm going let GenAI do the heavy lifting and generate out html and possibly CSS and from there I will manually refactor the code to preferred standard

Prompt to Claude Sonnet 5:

```text
Convert this resume format into html.
Please don't use a css framework.
Please use the least amount of css tags.
```
Image provided to LLM:
![](./docs/harvard-resume-format.jpg)

This is the [generated output](./docs/july-22-2026-harvard-resume-format.html) which I will refactor.

This is the whate the generated HTML looks like unaltered:
![](./docs/generated-harvard-resume-unaltered.jpg)

## HTML Adjustments

- UTF 8 will support most languages. I plan on using only English so I left this meta tag in.
- Because we will be applying mobile styling to our website we'll add the viewport meta tag width=device-width so mobile styling scales normally.
- We'll extract our styles into its own stylesheet after we are happy with our HTML markup.
- We'll simplify our HTML markup css selector to be as minimal as possible.

## Serve Static Website Locally

We need to serve our static website locally so we can start using stylesheets externally from our HTML page in a Cloud Developer Environment (CDE).

> This is not necessary with local development

Assuming we have node install we'll use the simple web-server http-server

### Install HTTP Server

''' sh
npm i http-server -g
'''

https://www.npmjs.com/package/http-server

### Server Website

http-server will server a public folder by default where the command is run.

'''sh
cd frontend
http-server
'''

## Image File Size Considerations

I have a background image that was 298KB.