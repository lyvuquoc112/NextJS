"use client";
/**UI */
import React, { ChangeEvent, useActionState, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../ui/dialog";
import { Label } from "../ui/label";
import * as actions from "@/actions";

/**Actions */
interface ShowMovieProps {
  id: string;
  title: string;
  description: string;
  image: string;
}

const ShowMovie = ({ data }: { data: ShowMovieProps }) => {
  const [openDialog, setOpenDialog] = useState(false);
  const [updatedMovie, setUpdatedMovie] = useState({ ...data });
  const [, updateMovieAction, isUpdating] = useActionState(
    async (_previousState: null, formData: FormData) => {
      await actions.updateMovie(formData);
      setOpenDialog(false);
      return null;
    },
    null,
  );

  const handleUpdateMovie = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof ShowMovieProps,
  ) => {
    setUpdatedMovie((prev) => ({ ...prev, [field]: e.target.value }));
  };

  return (
    <Card className="w-[300px]">
      <CardHeader>
        <CardTitle>{data.title}</CardTitle>
      </CardHeader>

      <CardContent>
        <img
          src={data.image}
          alt={data.title}
          className="w-full h-40 object-cover round"
        />

        <p className="mt-2">{data.description}</p>

        {/**Delete Button */}
        <form action={actions.deleteMovie} className="mt-4">
          <Input type="hidden" name="movieID" value={data.id} />
          <Button className="bg-red-500 px-4 py-2 text-white" type="submit">
            Delete
          </Button>
        </form>

        {/**Edit Dialog */}
        <Dialog open={openDialog} onOpenChange={setOpenDialog}>
          <DialogTrigger
            render={
              <Button variant="outline" className="mt-2">
                Edit
              </Button>
            }
          />

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Movie</DialogTitle>
              <form action={actions.editMovie} className="space-y-4">
                <div>
                  <Label>Title</Label>
                  <Input
                    type="text"
                    name="title"
                    value={updatedMovie.title}
                    onChange={(e) => handleUpdateMovie(e, "title")}
                  ></Input>
                </div>

                <div>
                  <Label>Description</Label>
                  <textarea
                    name="description"
                    value={updatedMovie.description}
                    onChange={(e) => handleUpdateMovie(e, "description")}
                    className="w-full p-2 border rounded"
                  />
                </div>
                <div>
                  <Label>Image URL</Label>
                  <Input
                    type="text"
                    name="imageUrl"
                    value={updatedMovie.image}
                    onChange={(e) => handleUpdateMovie(e, "image")}
                  />
                </div>
                <Input type="hidden" name="movieID" value={data.id} />
                <Button type="submit" disabled={isUpdating}>
                  {isUpdating ? "Saving..." : "Save"}
                </Button>
              </form>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
};

export default ShowMovie;
