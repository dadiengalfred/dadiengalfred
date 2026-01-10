import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";
import { v2 as cloudinary } from "cloudinary";

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function PUT(request: NextRequest) {
  await dbConnect();

  // Extract ID from URL
  const id = request.nextUrl.pathname.split("/").pop();

  try {
    const formData = await request.formData();
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const link = formData.get("link") as string;
    const tags =
      (formData.get("tags") as string).split(",")?.map((tag) => tag.trim()) ||
      [];
    const file = formData.get("image") as File;

    const project = await Project.findById(id);

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    let imageUrl = project.imageUrl;

    if (file && file.size > 0) {
      // Upload new image to Cloudinary
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      const uploadImage = () => {
        return new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            { folder: "portfolio_projects" },
            (error, result) => {
              if (error) return reject(error);
              resolve(result);
            }
          );
          uploadStream.end(buffer);
        });
      };

      const result: any = await uploadImage();
      imageUrl = result.secure_url;
    }

    project.title = title || project.title;
    project.description = description || project.description;
    project.link = link || project.link;
    project.tags = tags.length > 0 ? tags : project.tags;
    project.imageUrl = imageUrl;

    await project.save();

    return NextResponse.json({ success: true, data: project });
  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update project" },
      { status: 400 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  await dbConnect();
  const id = request.nextUrl.pathname.split("/").pop();

  try {
    const project = await Project.findByIdAndDelete(id);

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 }
    );
  }
}
